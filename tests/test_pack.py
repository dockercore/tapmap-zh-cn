#!/usr/bin/env python3
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"
FILES = ["zh-CN-core.json", "zh-CN-content.json", "zh-CN-countries.json"]
all_keys = set()

for name in FILES:
    path = ASSETS / name
    data = json.loads(path.read_text(encoding="utf-8"))
    assert isinstance(data, dict), f"{name}: root must be an object"
    assert data, f"{name}: dictionary is empty"
    for key, value in data.items():
        assert isinstance(key, str) and key.strip(), f"{name}: invalid key"
        assert isinstance(value, str) and value.strip(), f"{name}: invalid value for {key!r}"
        assert key not in all_keys or name == "zh-CN-countries.json", f"duplicate key: {key!r}"
        all_keys.add(key)
    print(f"{name}: {len(data)} entries")

for name in ["zh-CN.js", "install.sh", "uninstall.sh", "README.md"]:
    assert (ROOT / name).is_file() if name != "zh-CN.js" else (ASSETS / name).is_file()

print(f"Pack validation passed: {len(all_keys)} unique entries")
