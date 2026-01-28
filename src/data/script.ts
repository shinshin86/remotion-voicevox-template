import { CharacterId } from "../config";

// アニメーションの型定義
export type AnimationType = "none" | "fadeIn" | "slideUp" | "slideLeft" | "zoomIn" | "bounce";

// ビジュアルの型定義
export interface VisualContent {
  type: "image" | "text" | "none";
  // 画像の場合: public/content/からの相対パス（例: "screenshot.png"）
  src?: string;
  // テキストの場合: 表示するテキスト
  text?: string;
  // テキストのスタイル
  fontSize?: number;
  color?: string;
  // 表示アニメーション（デフォルト: fadeIn）
  animation?: AnimationType;
}

// 効果音の型定義
export interface SoundEffect {
  // public/se/からの相対パス（例: "chime.mp3"）
  src: string;
  // 音量（0-1）
  volume?: number;
}

// BGM設定
export interface BGMConfig {
  // public/bgm/からの相対パス（例: "background.mp3"）
  src: string;
  // 音量（0-1）
  volume?: number;
  // ループするか
  loop?: boolean;
}

// BGM設定（動画全体で使用）
// 使用しない場合はnullまたはコメントアウト
export const bgmConfig: BGMConfig | null = null;

// セリフデータの型定義
export interface ScriptLine {
  id: number;
  character: CharacterId;
  text: string; // 音声生成用（カタカナ可）
  displayText?: string; // 字幕表示用（英語表記など）。なければtextを使用
  scene: number;
  voiceFile: string;
  durationInFrames: number; // fps * playbackRate基準
  pauseAfter: number; // セリフ後の間（フレーム数）
  emotion?: "normal" | "happy" | "surprised" | "thinking" | "sad";
  // コンテンツエリアに表示するビジュアル
  visual?: VisualContent;
  // セリフ開始時に再生する効果音
  se?: SoundEffect;
}

// シーン定義
export interface SceneInfo {
  id: number;
  title: string;
  background: string;
}

// シーン定義
export const scenes: SceneInfo[] = [
  { id: 1, title: "オープニング", background: "gradient" },
  { id: 2, title: "特徴紹介", background: "solid" },
  { id: 3, title: "機能紹介", background: "solid" },
  { id: 4, title: "エンディング", background: "gradient" },
];

// AITuber OnAir 紹介動画スクリプト
export const scriptData: ScriptLine[] = [
  // シーン1: オープニング
  {
    id: 1,
    character: "zundamon",
    text: "今日はエーアイチューバーオンエアを紹介するのだ！",
    displayText: "今日はAITuber OnAirを紹介するのだ！",
    scene: 1,
    voiceFile: "01_zundamon.wav",
    durationInFrames: 128, // 3.53s
    pauseAfter: 10,
    emotion: "happy",
    visual: {
      type: "text",
      text: "AITuber OnAir",
      fontSize: 100,
      color: "#ffffff",
      animation: "zoomIn",
    },
  },
  {
    id: 2,
    character: "metan",
    text: "エーアイチューバーって何かしら？",
    displayText: "AITuberって何かしら？",
    scene: 1,
    voiceFile: "02_metan.wav",
    durationInFrames: 77, // 2.13s
    pauseAfter: 10,
  },
  {
    id: 3,
    character: "zundamon",
    text: "エーアイを使って自動で配信できるバーチャルユーチューバーのことなのだ！",
    displayText: "AIを使って自動で配信できるバーチャルYouTuberのことなのだ！",
    scene: 1,
    voiceFile: "03_zundamon.wav",
    durationInFrames: 184, // 5.10s
    pauseAfter: 15,
  },

  // シーン2: 特徴紹介
  {
    id: 4,
    character: "metan",
    text: "どんな特徴があるの？",
    scene: 2,
    voiceFile: "04_metan.wav",
    durationInFrames: 60, // 1.65s
    pauseAfter: 10,
    visual: {
      type: "text",
      text: "✨ 特徴",
      fontSize: 80,
      color: "#ffffff",
      animation: "fadeIn",
    },
  },
  {
    id: 5,
    character: "zundamon",
    text: "まず、ブラウザだけで完結するのだ！専用ソフトのインストールは不要なのだ！",
    scene: 2,
    voiceFile: "05_zundamon.wav",
    durationInFrames: 232, // 6.44s
    pauseAfter: 10,
    emotion: "happy",
    visual: {
      type: "text",
      text: "🌐 ブラウザ完結\nインストール不要",
      fontSize: 60,
      color: "#ffffff",
      animation: "slideUp",
    },
  },
  {
    id: 6,
    character: "metan",
    text: "それは手軽でいいわね。",
    scene: 2,
    voiceFile: "06_metan.wav",
    durationInFrames: 60, // 1.64s
    pauseAfter: 10,
  },
  {
    id: 7,
    character: "zundamon",
    text: "しかも無料で使えて、商用利用もオーケーなのだ！",
    displayText: "しかも無料で使えて、商用利用もOKなのだ！",
    scene: 2,
    voiceFile: "07_zundamon.wav",
    durationInFrames: 150, // 4.16s
    pauseAfter: 10,
    emotion: "happy",
    visual: {
      type: "text",
      text: "💰 無料\n商用利用OK",
      fontSize: 70,
      color: "#ffffff",
      animation: "bounce",
    },
  },
  {
    id: 8,
    character: "metan",
    text: "太っ腹ね！",
    scene: 2,
    voiceFile: "08_metan.wav",
    durationInFrames: 34, // 0.92s
    pauseAfter: 10,
    emotion: "surprised",
  },
  {
    id: 9,
    character: "zundamon",
    text: "ユーチューブとツイッチに対応しているのだ！",
    displayText: "YouTubeとTwitchに対応しているのだ！",
    scene: 2,
    voiceFile: "09_zundamon.wav",
    durationInFrames: 110, // 3.04s
    pauseAfter: 15,
    visual: {
      type: "text",
      text: "📺 YouTube\n📺 Twitch",
      fontSize: 70,
      color: "#ffffff",
      animation: "slideLeft",
    },
  },

  // シーン3: 機能紹介
  {
    id: 10,
    character: "metan",
    text: "どんな機能があるの？",
    scene: 3,
    voiceFile: "10_metan.wav",
    durationInFrames: 55, // 1.53s
    pauseAfter: 10,
    visual: {
      type: "text",
      text: "⚙️ 機能",
      fontSize: 80,
      color: "#ffffff",
      animation: "fadeIn",
    },
  },
  {
    id: 11,
    character: "zundamon",
    text: "コメントに自動で返信してくれるのだ！",
    scene: 3,
    voiceFile: "11_zundamon.wav",
    durationInFrames: 105, // 2.90s
    pauseAfter: 10,
    visual: {
      type: "text",
      text: "💬 コメント自動応答",
      fontSize: 60,
      color: "#ffffff",
      animation: "slideUp",
    },
  },
  {
    id: 12,
    character: "zundamon",
    text: "さらに、配信画面を見てエーアイがコメントしてくれる機能もあるのだ！",
    displayText: "さらに、配信画面を見てAIがコメントしてくれる機能もあるのだ！",
    scene: 3,
    voiceFile: "12_zundamon.wav",
    durationInFrames: 194, // 5.37s
    pauseAfter: 10,
    emotion: "happy",
    visual: {
      type: "text",
      text: "👀 画面認識\n→ AIが実況",
      fontSize: 60,
      color: "#ffffff",
      animation: "zoomIn",
    },
  },
  {
    id: 13,
    character: "metan",
    text: "ゲーム配信で実況してくれるってこと？すごいわね！",
    scene: 3,
    voiceFile: "13_metan.wav",
    durationInFrames: 141, // 3.90s
    pauseAfter: 10,
    emotion: "surprised",
  },
  {
    id: 14,
    character: "zundamon",
    text: "オープンエーアイのジーピーティーやグーグルのジェミナイに対応しているのだ！",
    displayText: "OpenAIのGPTやGoogleのGeminiに対応しているのだ！",
    scene: 3,
    voiceFile: "14_zundamon.wav",
    durationInFrames: 180, // 4.98s
    pauseAfter: 10,
    visual: {
      type: "text",
      text: "🤖 GPT / Gemini",
      fontSize: 70,
      color: "#ffffff",
      animation: "fadeIn",
    },
  },
  {
    id: 15,
    character: "zundamon",
    text: "音声はボイスボックスやボイスピーク、アイビススピーチなどが使えるのだ！",
    displayText: "音声はVOICEVOXやVOICEPEAK、AivisSpeechなどが使えるのだ！",
    scene: 3,
    voiceFile: "15_zundamon.wav",
    durationInFrames: 204, // 5.64s
    pauseAfter: 10,
    visual: {
      type: "text",
      text: "🔊 VOICEVOX\nVOICEPEAK\nAivisSpeech",
      fontSize: 50,
      color: "#ffffff",
      animation: "slideUp",
    },
  },
  {
    id: 16,
    character: "metan",
    text: "アバターはどうするの？",
    scene: 3,
    voiceFile: "16_metan.wav",
    durationInFrames: 58, // 1.59s
    pauseAfter: 10,
  },
  {
    id: 17,
    character: "zundamon",
    text: "ブイアールエムモデルや画像、動画ループにも対応しているのだ！デフォルトアバターもあるのだ！",
    displayText: "VRMモデルや画像、動画ループにも対応しているのだ！デフォルトアバターもあるのだ！",
    scene: 3,
    voiceFile: "17_zundamon.wav",
    durationInFrames: 252, // 6.98s
    pauseAfter: 15,
    visual: {
      type: "text",
      text: "🎭 VRMモデル\n🖼️ 画像 / 動画",
      fontSize: 60,
      color: "#ffffff",
      animation: "bounce",
    },
  },

  // シーン4: エンディング
  {
    id: 18,
    character: "metan",
    text: "こんな人におすすめね。顔出しに抵抗がある人や、喋るのが苦手な人！",
    scene: 4,
    voiceFile: "18_metan.wav",
    durationInFrames: 199, // 5.53s
    pauseAfter: 10,
    visual: {
      type: "text",
      text: "👤 顔出し不要\n🎤 喋り不要",
      fontSize: 60,
      color: "#ffffff",
      animation: "fadeIn",
    },
  },
  {
    id: 19,
    character: "zundamon",
    text: "エーアイが代わりに配信してくれるから安心なのだ！",
    displayText: "AIが代わりに配信してくれるから安心なのだ！",
    scene: 4,
    voiceFile: "19_zundamon.wav",
    durationInFrames: 136, // 3.75s
    pauseAfter: 10,
    emotion: "happy",
  },
  {
    id: 20,
    character: "zundamon",
    text: "エーアイチューバーオンエアで配信を始めてみるのだ！",
    displayText: "AITuber OnAirで配信を始めてみるのだ！",
    scene: 4,
    voiceFile: "20_zundamon.wav",
    durationInFrames: 136, // 3.77s
    pauseAfter: 10,
    emotion: "happy",
    visual: {
      type: "text",
      text: "aituberonair.com",
      fontSize: 70,
      color: "#ffffff",
      animation: "zoomIn",
    },
  },
  {
    id: 21,
    character: "metan",
    text: "バイバイ〜！",
    scene: 4,
    voiceFile: "21_metan.wav",
    durationInFrames: 25, // 0.68s
    pauseAfter: 0,
  },
  {
    id: 22,
    character: "zundamon",
    text: "バイバイなのだ〜！",
    scene: 4,
    voiceFile: "22_zundamon.wav",
    durationInFrames: 46, // 1.26s
    pauseAfter: 60,
    emotion: "happy",
  },
];

// VOICEVOXスクリプト生成用
export const generateVoicevoxScript = (
  data: ScriptLine[],
  characterSpeakerMap: Record<CharacterId, number>
) => {
  return data.map((line) => ({
    id: line.id,
    character: line.character,
    speakerId: characterSpeakerMap[line.character],
    text: line.text, // 音声生成はtextを使用
    outputFile: line.voiceFile,
  }));
};
