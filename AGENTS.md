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
- コメントは自明な処理の説明に使わず、意図や複雑な判断を理解する助けになる場合に短く書く。
- 変更後は、何を変えたかと主な設計上の理由を、初学者にも分かる言葉で簡潔に説明する。
