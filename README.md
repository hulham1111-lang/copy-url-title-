# URLとタイトルをコピー

ワンクリックで表示中のWebページのURLとタイトルをクリップボードにコピーするChrome拡張機能（Manifest V3）です。

## 使い方

1. ツールバーの拡張アイコンをクリックしてポップアップを開く
2. 「URLとタイトルをコピー」ボタンをクリック
3. クリップボードに「タイトル + 改行 + URL」の形式でコピーされます

※ Chromeの内部ページ（chrome:// など）ではコピーできません。

## フォルダ構造

```
chrome_extention/
├── manifest.json       # 拡張機能の設定
├── service-worker.js   # バックグラウンド（Service Worker）
├── popup/              # ポップアップUI
│   ├── popup.html
│   ├── popup.js
│   └── popup.css
├── options/            # オプション画面
├── content/            # コンテンツスクリプト用
├── icons/              # アイコン用（未使用時は空でOK）
└── assets/             # 共通リソース
```

## 開発の流れ

1. Chrome で `chrome://extensions/` を開く
2. 「デベロッパーモード」をON
3. 「パッケージ化されていない拡張機能を読み込む」でこのフォルダを選択

アイコンは未設定のため、Chromeのデフォルトアイコン（パズルピース）が表示されます。後から `icons/` にPNGを置き、manifest.json に `icons` と `action.default_icon` を追加すれば独自アイコンにできます。
