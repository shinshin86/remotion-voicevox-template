# Remotion + VOICEVOX 動画テンプレート

ずんだもん＆めたんの掛け合い紹介動画を簡単に作成できるテンプレートです。

![デフォルトの黒板風デザイン](https://img.shields.io/badge/デザイン-黒板風-2d5a3d)
![解像度](https://img.shields.io/badge/解像度-1920x1080-blue)
![フレームレート](https://img.shields.io/badge/FPS-30-green)

## 特徴

- **対話的な動画作成** - Claude Codeと会話しながら動画を作成
- **自動音声生成** - VOICEVOXで高品質な音声を自動生成
- **口パクアニメーション** - キャラクターが自然に話しているように見える
- **表情差分対応** - happy, surprised, thinking, sad などの表情切り替え
- **BGM・効果音対応** - 場面に合わせた音声演出
- **カスタマイズ可能** - YAMLファイルでフォント、色、レイアウトを簡単変更

---

## クイックスタート

### 1. 必要なもの

| ソフト | 説明 |
|--------|------|
| [Node.js 18+](https://nodejs.org/) | JavaScript実行環境 |
| [VOICEVOX](https://voicevox.hiroshiba.jp/) | 無料の音声合成ソフト |
| [Claude Code](https://claude.ai/code) | 対話的に動画を作成（推奨） |

### 2. セットアップ

```bash
git clone https://github.com/nyanko3141592/remotion-voicevox-template.git my-video
cd my-video
npm install
```

### 3. VOICEVOXを起動

VOICEVOXアプリを起動しておいてください（音声生成に必要）。

### 4. プレビューサーバーを起動

```bash
npm start
```

ブラウザで http://localhost:3000 を開くとプレビューが表示されます。
デモ用のセリフと音声が含まれているので、すぐに動作確認できます。

### 5. 動画を作成（Claude Code使用時）

```bash
claude  # 別ターミナルでClaude Codeを起動
```

Claude Codeに話しかけるだけ：

```
「〇〇の紹介動画を作りたい」
```

---

## 作業フロー

```
┌─────────────────────────────────────────────────────────────────┐
│                         準備                                    │
│  ┌──────────┐    ┌──────────┐    ┌──────────┐                 │
│  │ Node.js  │    │ VOICEVOX │    │  Claude  │                 │
│  │ インストール│    │   起動   │    │   起動   │                 │
│  └──────────┘    └──────────┘    └──────────┘                 │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│  1. セリフ作成                                                   │
│     「〇〇の紹介動画を作りたい」                                  │
│                              │                                  │
│                              ▼                                  │
│     Claude がセリフを自動生成 → src/data/script.ts               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│  2. 音声生成                                                     │
│     「音声を生成して」                                            │
│                              │                                  │
│                              ▼                                  │
│     VOICEVOX API で音声生成 → public/voices/*.wav               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│  3. プレビュー・修正                                              │
│     「プレビュー見せて」                                          │
│                              │                                  │
│              ┌───────────────┴───────────────┐                  │
│              ▼                               ▼                  │
│         問題なし                          修正あり               │
│              │                    「ID 3のセリフを変えて」        │
│              │                               │                  │
│              │                               ▼                  │
│              │                    セリフ修正 → 音声再生成         │
│              │                               │                  │
│              └───────────────┬───────────────┘                  │
│                              │                                  │
└──────────────────────────────┼──────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│  4. 動画出力                                                     │
│     「動画を出力して」                                            │
│                              │                                  │
│                              ▼                                  │
│     Remotion でレンダリング → out/video.mp4  🎉                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## よく使う指示

| やりたいこと | 指示の例 |
|-------------|---------|
| 新規作成 | 「〇〇の紹介動画を作って」 |
| セリフ修正 | 「ID 3のセリフを変更して」 |
| 発音修正 | 「GitHubをギットハブって発音して」 |
| 音声生成 | 「音声を生成して」 |
| プレビュー | 「プレビュー見せて」 |
| 動画出力 | 「動画を出力して」 |

---

## コマンド一覧

| コマンド | 説明 |
|---------|------|
| `npm start` | プレビュー（http://localhost:3000） |
| `npm run voices` | 音声生成 |
| `npm run build` | 動画出力（out/video.mp4） |
| `npm run init` | 新規プロジェクト初期化 |

---

## キャラクター画像

`video-settings.yaml`で`useImages: true`に設定し、画像を配置：

```
public/images/
├── zundamon/
│   ├── mouth_open.png   # 口開き（必須）
│   ├── mouth_close.png  # 口閉じ（必須）
│   ├── happy_open.png   # 表情差分（任意）
│   └── ...
├── metan/
│   └── ...
└── miko/
    └── ...
```

画像がない場合はプレースホルダーが表示されます。

---

## カスタマイズ

`video-settings.yaml`でスタイルを変更できます：

```yaml
font:
  family: "Noto Sans JP"
  size: 48
  color: "#ffffff"

character:
  height: 367
  useImages: true
  leftId: "metan"
  rightId: "zundamon"

colors:
  zundamon: "#228B22"
  metan: "#FF1493"
  miko: "#FF1493"
```

## 音声エンジン設定

キャラクターごとの音声は `voice-settings.yaml` で設定します（AITuber OnAir Voice 連携）。

```yaml
defaults:
  voicevoxApiUrl: "http://localhost:50021"
  voicepeakApiUrl: "http://localhost:20202"

characters:
  zundamon:
    engineType: "voicevox"
    speaker: "3"
  metan:
    engineType: "voicevox"
    speaker: "2"
  miko:
    engineType: "voicepeak"
    speaker: "f1"
    # apiKey: "YOUR_API_KEY"
    # apiKeyEnv: "VOICE_API_KEY"
```

`video-settings.yaml` の `character.leftId` / `rightId` を切り替えると、
表示キャラクターに合わせて音声生成も切り替わります。

### 重要: 音声ファイル名について（現状仕様）

- 音声ファイル名は **`src/data/script.ts` の `voiceFile` がそのまま使われます**
- そのため、表示キャラを切り替えても **ファイル名は変わりません**
  - 例: 表示は `miko` でも、`02_metan.wav` というファイル名で生成されます

混乱を避けるため、**当面はこの仕様（固定ファイル名）を維持**します。  
ファイル名をキャラ名に合わせたい場合は、`voiceFile` の命名ルールと再生ロジックを
合わせて変更する必要があります。

### AITuber OnAir Voice の使い方

- `engineType` と `speaker` をキャラクターごとに設定します
- APIキーが必要なエンジンは `apiKey` または `apiKeyEnv` を指定します（ローカルサーバーは不要）
- ローカル型エンジンは `defaults` のURLを調整します

音声生成は `npm run voices` を実行します。  
※ 対象エンジン（VOICEVOX/VOICEPEAK など）は事前に起動してください。

### 他の声を使いたい場合（例）

1. `voice-settings.yaml` の該当キャラに `engineType` / `speaker` を設定  
2. 必要なら `apiKey` または `apiKeyEnv` を設定  
3. `npm run voices` で音声ファイルを再生成

### キャラクターを追加する手順

1. 画像を配置: `public/images/{characterId}/mouth_open.png` と `mouth_close.png`
2. `src/config.ts` にキャラクター定義を追加
   - `CharacterId` にID追加
   - `DEFAULT_CHARACTERS` に追加（位置・色・画像パス）
3. `video-settings.yaml` に色を追加
4. `voice-settings.yaml` に音声設定を追加
5. セリフで使うなら `src/data/script.ts` の `character` に新IDを指定

表示だけ切り替えたい場合は `video-settings.yaml` の `leftId/rightId` を変更するだけでOKです。

---

## BGM・効果音

効果音を追加して動画をより魅力的に：

```typescript
// セリフに効果音を追加
{
  text: "ここがポイントなのだ！",
  se: { src: "point.mp3", volume: 0.8 },
}
```

効果音の入手方法は **[効果音ガイド](./docs/sound-effects-guide.md)** を参照してください。

---

## 詳しい使い方

詳細は **[CLAUDE.md](./CLAUDE.md)** を参照してください。

---

## ライセンス

MIT License

キャラクター（ずんだもん・四国めたん）の利用規約は各公式サイトをご確認ください。
