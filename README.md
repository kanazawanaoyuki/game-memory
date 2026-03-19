# Memory Game (神経衰弱)

Next.js + React + TypeScript で作った、学習用のシンプルな神経衰弱ゲームです。

## ファイル構成

```text
.
├── app
│   ├── globals.css         # 全体スタイル
│   ├── layout.tsx          # 共通レイアウト
│   └── page.tsx            # トップページ
├── components
│   ├── Card.tsx            # 1枚のカード表示
│   └── MemoryGame.tsx      # ゲーム全体ロジック
├── next.config.mjs
├── package.json
├── tsconfig.json
└── README.md
```

## 起動方法

```bash
npm install
npm run dev
```

`http://localhost:3000` で確認できます。

## 実装している機能

- カードを複数枚表示
- カードをクリックして表向き表示
- 2枚めくったら一致判定
- 一致ならそのまま固定
- 不一致なら一定時間後に裏返す
- 全カード一致でクリアメッセージ表示
- リセットボタンで再スタート

## 学習ポイント

- `useState` による状態管理
- 配列の `map` / `find` / `every` を使った更新・判定
- クリック制御（判定中の入力制限）
