# 1+1=4 前提パズル

- オーナー: Koshin（個人iOS開発・副業）。返事は日本語・くだけた口調で、正直に。「お前」と呼ばない
- やること: `HANDOFF.md` の順に進める。デザイン・収益化・演出の方針と理由は `docs/STRATEGY.md`。各項目の「完了の条件」を満たしたら次へ
- 進み方・検査・やってはいけないことは `README.md` と `HANDOFF.md` §0 にある
  - web/ を直したら `./tools/build.sh` → `node web/test.js` → `python3 tests/e2e.py`（両方OKになるまで）
  - `web/stages.js`・乱数の種・保存キー `zentei-v2` は変えない
- オーナー本人にしかできない手続き（HANDOFF §0.5: 有料App契約・税務・口座、AdMobアカウント、ドメインへのファイル設置など）は、手順を短く書いて頼む。代わりにやったことにしない
- オーナーのMacは2017年製・Xcode 15.2。提出用ビルドは GitHub Actions（公開リポジトリなので無料。`.github/workflows/testflight.yml`）で TestFlight へ。確認は TestFlight の実機だけ
