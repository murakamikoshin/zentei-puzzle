#!/bin/bash
# この Mac(Xcode 15.2)で iOS の外枠がビルドできるか確かめる。広告 SDK だけ 11.2.0 に差し替える(13 は Xcode 26 が要る)。
# 提出用のビルドは GitHub Actions(.github/workflows/testflight.yml)。 使い方: tools/check_ios_build.sh
set -e
cd "$(dirname "$0")/.."
python3 - <<'PY'
import re
s = open('project.yml', encoding='utf-8').read()
assert '    exactVersion: 13.12.0\n' in s
s = s.replace("    exactVersion: 13.12.0\n", "    exactVersion: 11.2.0\n")
s = re.sub(r'^name: .*$', 'name: ZenteiCheck', s, count=1, flags=re.M)
open('.check-project.yml', 'w', encoding='utf-8').write(s)
PY
~/.local/xcodegen-dl/xcodegen/bin/xcodegen --spec .check-project.yml >/dev/null
DD=${TMPDIR:-/tmp}/zentei_check_dd
set +e
xcodebuild -project ZenteiCheck.xcodeproj -scheme ZenteiPuzzle -sdk iphoneos -configuration Release -derivedDataPath "$DD" CODE_SIGNING_ALLOWED=NO build 2>&1 | grep -E "error:|ios/ZenteiPuzzle/.*warning:|BUILD" | sort -u
r=${PIPESTATUS[0]}
rm -rf ZenteiCheck.xcodeproj .check-project.yml
exit $r
