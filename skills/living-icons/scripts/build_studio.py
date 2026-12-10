"""Export the original standalone Studio without network or build dependencies."""
from pathlib import Path
import shutil
import sys

if len(sys.argv) != 2:
    raise SystemExit("Usage: python3 scripts/build_studio.py /path/Living-Icons-Studio.html")
base = Path(__file__).resolve().parents[1]
source = base / "studio.html"
target = Path(sys.argv[1]).expanduser().resolve()
if source.resolve() != target:
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(source, target)
print(target)
