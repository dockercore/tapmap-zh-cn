#!/bin/bash
set -euo pipefail

APP="${1:-/Applications/TapMap.app}"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ASSETS="$APP/Contents/Resources/tapmap/assets"
FILES=(zh-CN.js zh-CN-core.json zh-CN-content.json zh-CN-countries.json)

if [[ ! -d "$ASSETS" ]]; then
  echo "未找到 TapMap 资源目录：$ASSETS" >&2
  exit 1
fi
if pgrep -f "$APP/Contents/MacOS/TapMap" >/dev/null 2>&1; then
  echo "TapMap 正在运行。请先从 macOS 菜单栏退出 TapMap，再执行安装。" >&2
  exit 2
fi
for file in "${FILES[@]}"; do
  if [[ ! -f "$SCRIPT_DIR/assets/$file" ]]; then
    echo "缺少语言包文件：$SCRIPT_DIR/assets/$file" >&2
    exit 1
  fi
done

VERSION="$(/usr/libexec/PlistBuddy -c 'Print :CFBundleShortVersionString' "$APP/Contents/Info.plist")"
STAMP="$(date +%Y%m%d-%H%M%S)"
BACKUP_DIR="$HOME/Library/Application Support/TapMap-zh-CN/$VERSION/$STAMP"
mkdir -p "$BACKUP_DIR"

for file in "${FILES[@]}"; do
  if [[ -f "$ASSETS/$file" ]]; then
    cp -p "$ASSETS/$file" "$BACKUP_DIR/$file"
  fi
  cp "$SCRIPT_DIR/assets/$file" "$ASSETS/$file"
done

STATE_DIR="$HOME/Library/Application Support/TapMap-zh-CN"
mkdir -p "$STATE_DIR"
printf '%s\n' "$BACKUP_DIR" > "$STATE_DIR/latest-backup"

printf 'TapMap 简体中文语言包已安装。\n版本：%s\n备份：%s\n请重新启动 TapMap。\n' "$VERSION" "$BACKUP_DIR"
