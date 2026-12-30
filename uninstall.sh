#!/bin/bash
set -euo pipefail

APP="${1:-/Applications/TapMap.app}"
ASSETS="$APP/Contents/Resources/tapmap/assets"
FILES=(zh-CN.js zh-CN-core.json zh-CN-content.json zh-CN-countries.json)
STATE_DIR="$HOME/Library/Application Support/TapMap-zh-CN"
BACKUP_DIR=""

if pgrep -f "$APP/Contents/MacOS/TapMap" >/dev/null 2>&1; then
  echo "TapMap 正在运行。请先从 macOS 菜单栏退出 TapMap，再执行恢复。" >&2
  exit 2
fi
if [[ -f "$STATE_DIR/latest-backup" ]]; then
  BACKUP_DIR="$(cat "$STATE_DIR/latest-backup")"
fi

for file in "${FILES[@]}"; do
  if [[ -n "$BACKUP_DIR" && -f "$BACKUP_DIR/$file" ]]; then
    cp -p "$BACKUP_DIR/$file" "$ASSETS/$file"
  else
    rm -f "$ASSETS/$file"
  fi
done

printf 'TapMap 简体中文语言包已移除，原文件已恢复。请重新启动 TapMap。\n'
