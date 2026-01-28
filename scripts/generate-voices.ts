#!/usr/bin/env npx ts-node

/**
 * 音声一括生成スクリプト（@aituber-onair/voice対応）
 *
 * 使用方法:
 *   npx ts-node scripts/generate-voices.ts
 */

import * as fs from "fs";
import * as path from "path";
import { execSync } from "child_process";
import * as yaml from "yaml";
import { VoiceEngineAdapter } from "@aituber-onair/voice";

const ROOT_DIR = process.cwd();

const SCRIPT_PATH = path.join(ROOT_DIR, "src/data/script.ts");
const OUTPUT_DIR = path.join(ROOT_DIR, "public/voices");
const VOICE_SETTINGS_PATH = path.join(ROOT_DIR, "voice-settings.yaml");
const VIDEO_SETTINGS_PATH = path.join(ROOT_DIR, "video-settings.yaml");

interface ScriptLine {
  id: number;
  character: string;
  text: string;
  voiceFile: string;
}

interface VoiceCharacterConfig {
  engineType: string;
  speaker: string;
  apiKey?: string;
  apiKeyEnv?: string;
  [key: string]: unknown;
}

interface VoiceSettingsFile {
  defaults?: Record<string, unknown>;
  characters: Record<string, VoiceCharacterConfig>;
}

interface VideoSettingsFile {
  character?: {
    leftId?: string;
    rightId?: string;
  };
  video?: {
    fps?: number;
    playbackRate?: number;
  };
}

type VoiceServiceOptions = Record<string, unknown>;

function readYaml<T>(filePath: string): T {
  const content = fs.readFileSync(filePath, "utf-8");
  return yaml.parse(content) as T;
}

function resolveDisplayCharacterId(
  roleId: string,
  displayMap: { leftId: string; rightId: string }
): string {
  if (roleId === "metan") return displayMap.leftId;
  if (roleId === "zundamon") return displayMap.rightId;
  return roleId;
}

function buildVoiceOptions(
  defaults: Record<string, unknown> | undefined,
  config: VoiceCharacterConfig
): VoiceServiceOptions {
  const merged: Record<string, unknown> = { ...(defaults ?? {}), ...config };
  const apiKeyEnv = merged.apiKeyEnv as string | undefined;
  const apiKey =
    (merged.apiKey as string | undefined) ??
    (apiKeyEnv ? process.env[apiKeyEnv] : undefined);

  const { apiKeyEnv: _ignored, ...rest } = merged;

  return {
    ...(rest as VoiceServiceOptions),
    ...(apiKey ? { apiKey } : {}),
  };
}

// WAVファイルの長さを取得（秒）
function getWavDuration(filePath: string): number {
  try {
    const result = execSync(
      `python3 -c "import wave; w=wave.open('${filePath}','r'); print(w.getnframes()/w.getframerate())"`,
      { encoding: "utf-8" }
    );
    return parseFloat(result.trim());
  } catch (e) {
    console.error(`Failed to get duration for ${filePath}`);
    return 0;
  }
}

async function synthesizeToBuffer(
  options: VoiceServiceOptions,
  text: string
): Promise<ArrayBuffer> {
  return new Promise<ArrayBuffer>((resolve, reject) => {
    const adapter = new VoiceEngineAdapter({
      ...options,
      onPlay: async (audioBuffer) => {
        resolve(audioBuffer);
      },
    });

    adapter.speak({ text }).catch(reject);
  });
}

// メイン処理
async function main() {
  if (!fs.existsSync(VOICE_SETTINGS_PATH)) {
    console.error("voice-settings.yaml が見つかりません。");
    process.exit(1);
  }

  const voiceSettings = readYaml<VoiceSettingsFile>(VOICE_SETTINGS_PATH);
  const videoSettings = readYaml<VideoSettingsFile>(VIDEO_SETTINGS_PATH);

  const fps = videoSettings.video?.fps ?? 30;
  const playbackRate = videoSettings.video?.playbackRate ?? 1.2;

  const displayMap = {
    leftId: videoSettings.character?.leftId ?? "metan",
    rightId: videoSettings.character?.rightId ?? "zundamon",
  };

  if (!voiceSettings.characters || Object.keys(voiceSettings.characters).length === 0) {
    console.error("voice-settings.yaml に characters がありません。");
    process.exit(1);
  }

  // 出力ディレクトリ作成
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  // script.tsを読み込んで簡易パース
  console.log("スクリプトデータを読み込んでいます...");
  const scriptData: ScriptLine[] = [];
  const scriptContent = fs.readFileSync(SCRIPT_PATH, "utf-8");
  const scriptDataMatch = scriptContent.match(
    /export const scriptData[^=]*=\s*\[([\s\S]*?)\];/
  );

  if (scriptDataMatch) {
    const dataStr = scriptDataMatch[1];
    const lineMatches = dataStr.matchAll(
      /\{\s*id:\s*(\d+),\s*character:\s*"([^"]+)",\s*text:\s*"([^"]+)"[^}]*voiceFile:\s*"([^"]+)"/g
    );

    for (const match of lineMatches) {
      scriptData.push({
        id: parseInt(match[1]),
        character: match[2],
        text: match[3],
        voiceFile: match[4],
      });
    }
  }

  console.log(`${scriptData.length}件のセリフを処理します...`);

  const durations: { id: number; file: string; duration: number; frames: number }[] = [];

  for (const line of scriptData) {
    const displayCharacter = resolveDisplayCharacterId(line.character, displayMap);
    const charConfig = voiceSettings.characters[displayCharacter];

    if (!charConfig) {
      console.error(`voice-settings.yaml に設定がないキャラクター: ${displayCharacter}`);
      continue;
    }

    const options = buildVoiceOptions(voiceSettings.defaults, charConfig);
    const outputPath = path.join(OUTPUT_DIR, line.voiceFile);

    try {
      console.log(
        `Generating: ${line.voiceFile} [${displayCharacter}/${options.engineType}]`
      );

      const audio = await synthesizeToBuffer(options, line.text);
      fs.writeFileSync(outputPath, Buffer.from(audio));

      const duration = getWavDuration(outputPath);
      const frames = Math.ceil(duration * fps * playbackRate);

      durations.push({
        id: line.id,
        file: line.voiceFile,
        duration,
        frames,
      });

      console.log(`  -> ${duration.toFixed(2)}s, ${frames} frames`);
    } catch (e) {
      console.error(`Error generating ${line.voiceFile}:`, e);
    }
  }

  const resultPath = path.join(OUTPUT_DIR, "durations.json");
  fs.writeFileSync(resultPath, JSON.stringify(durations, null, 2));
  console.log(`\nDuration data saved to: ${resultPath}`);

  console.log("\n=== script.ts更新用 ===");
  for (const d of durations) {
    console.log(`ID ${d.id}: durationInFrames: ${d.frames}, // ${d.duration.toFixed(2)}s`);
  }
}

main().catch(console.error);
