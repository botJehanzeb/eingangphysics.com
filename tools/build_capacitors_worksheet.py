#!/usr/bin/env python3
"""Generate the capacitors worksheet. Kept as the original entry point."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_worksheet import build

if __name__ == "__main__":
    bundle = sys.argv[1] if len(sys.argv) > 1 else None
    build("capacitors", bundle)
