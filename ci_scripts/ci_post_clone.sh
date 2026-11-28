#!/bin/sh
# Xcode Cloud: リポジトリを取得した直後に実行される。XcodeGen で .xcodeproj を作り直す(project.yml が正)
set -e
cd "$CI_PRIMARY_REPOSITORY_PATH"
if ! command -v xcodegen >/dev/null 2>&1; then
  brew install xcodegen
fi
xcodegen generate
