---
title: "規約、品質、AI"
description: "標準、検証、機械可読な情報源によって、ガイドで説明する動作をどのように裏付けるかを説明します。"
---

# 規約、品質、AI

この章では、ガイドで説明する動作を SIMAI Framework がどう検証するかを紹介します。たとえばサイズ `1` のボタンと入力欄の高さが揃うこと、旧属性名が引き続き使えること、複合コンポーネントが隣のコンポーネントを壊さないこと、公開サイトが検証済みのリリースを配信していることを確認します。

確認は3つの部分からなります。

- **標準**は、個別の実装、ブラウザー、コンポーネントの外観に依存しない要件を定めます（[標準とは](/ja/guide/standards/what-is/#規約とは)から[ポートと検証セット](/ja/guide/standards/ports/)まで）。
- **検証**では、標準と共通の品質原則を自動テストと測定で確認します（[Framework 全体の品質の原則](/ja/guide/standards/quality-principles/)から[プロジェクト側での利用方法の検証](/ja/guide/standards/project-checks/)まで）。
- **マシン可読なソース** — プログラムが読み取れる形式の標準、マニフェスト、変更ログを含む。AIアシスタント（[作業について](/ja/guide/standards/ai/#ai-と連携した開発)）を含む。

スマートコンポーネントのマニフェスト、検証、AI 向けの規則については、[コンポーネントのフォルダーとマニフェスト](/ja/guide/smart-components/folder/)、[検証](/ja/guide/smart-components/quality/)、[AI 向けの規則](/ja/guide/smart-components/ai/#作業上の規則)を参照してください。ここでは Framework 全体を対象に、各章の内容を関連付けて説明します。

## この章のページ

- [標準とは](/ja/guide/standards/what-is/)
- [標準の一覧](/ja/guide/standards/map/)
- [コンポーネント間の連携規則](/ja/guide/standards/interaction-rules/)
- [ポートと検証セット](/ja/guide/standards/ports/)
- [品質の原則](/ja/guide/standards/quality-principles/)
- [Framework 自体の検証](/ja/guide/standards/framework-checks/)
- [プロジェクト側での利用方法の検証](/ja/guide/standards/project-checks/)
- [AI を使った開発](/ja/guide/standards/ai/)
