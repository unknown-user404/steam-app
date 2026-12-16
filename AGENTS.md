<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## プロジェクトの実装方針

- 要件を満たす、できるだけシンプルな実装を優先する。
- 読みやすさや重複の解消に必要な場合を除き、抽象化・デザインパターン・依存関係を増やさない。
- コンポーネントの分割や共通処理の抽出は、責務が明確になり、保守しやすくなる場合に行う。
- 変更範囲は依頼内容に絞り、無関係なコードのリファクタリングは行わない。

## 学習しやすさ

- 初学者が処理の流れを追えるよう、既存の構成や技術と一貫した、素直で明示的な書き方を優先する。
- 新しい技術や設計手法、依存関係は必要な場合に限り、導入するときは理由を説明する。
- 変更後は、何を変えたかと主な設計上の理由を、初学者にも分かる言葉で簡潔に説明する。

## 実装時のコメント記述ルール

- 新規実装・修正と同時に、初学者や新しく参加したエンジニアが処理を追えるよう、変更箇所の日本語コメントを追加・更新する。
- 処理の直前に「いつ動くか」「なぜ必要か」「次にどこへ進むか」のうち、コードだけでは分かりにくい点を常体（〜する）で短く書く。自明な処理の逐語的な説明は省く。
- 長い処理では入口の関数を示し、主な段階に ① ② ③ と実行順に番号を付ける。ファイルをまたぐときは、呼び出し先のファイル名・関数名と、戻り値をどこで使うかを示す。
- React では、初回表示・操作時・再描画の違いや、状態の更新がどの表示に反映されるかを説明する。API 通信では、ブラウザとサーバーの役割、空の結果と失敗時の違いを示す。
- 件数制限や単位変換などは、必要に応じて具体例を添える。例「80 本所持している場合、診断には上位 50 本を使い、おすすめから除くために全 80 本の ID を送る。」
- TypeScript・JavaScript では `//`、JSX の要素内では `{/* ... */}`、CSS では `/* ... */` を使う。
- 変更後は入口から結果表示まで読み直し、コメントの用語・番号・参照先・分岐条件が実装と一致するか確認する。古くなった説明は修正または削除する。

### コメントの用語・表記

同じ意味には次の表記を使う。関数名・変数名・API の項目名はコードどおりに書く。新しい用語は既存の表記を確認し、初出で短く意味を補う。

| 対象 | 統一する表記・使い分け |
| --- | --- |
| 実行場所 | ブラウザ、サーバー。Next.js の分類名はクライアントコンポーネント、サーバーコンポーネント |
| React | 状態（state）、親から子に渡す値（props）、再描画（再レンダリング）。説明後は「状態」「props」「再描画」を使う |
| API 通信 | リクエスト、応答、取得中、取得失敗。通信先はアプリ内の API、Steam API、Gemini API を区別する |
| 識別子 | ユーザーは Steam ID、ゲームはゲーム ID（`appid`） |
| ゲーム情報 | 所持ゲーム、プレイ時間（分・時間を明記）、診断結果、おすすめ候補（選出前）、おすすめゲーム（選出後） |
| 診断結果 | 遊び方の提案（`recommendations`）とおすすめゲーム（`recommendedGames`）を区別する |
