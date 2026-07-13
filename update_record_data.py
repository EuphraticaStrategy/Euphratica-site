# Regenerates record-data.js from the live Euphratica paper portfolio.
# Run this before each site deployment so the chart stays current:
#   python update_record_data.py
import json, io, os

SRC = os.path.expanduser("~/.euphratica/portfolio.json")
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "record-data.js")

d = json.load(io.open(SRC, encoding="utf-8"))
rows = []
for s in d["daily_snapshots"]:
    if s.get("portfolio_return_pct") is None or s.get("spy_return_pct") is None:
        continue
    rows.append([s["date"], round(s["portfolio_return_pct"] * 100, 2), round(s["spy_return_pct"] * 100, 2)])

with io.open(OUT, "w", encoding="utf-8", newline="\n") as f:
    f.write("// Auto-generated from the Euphratica paper portfolio (daily snapshots).\n")
    f.write("// Regenerate with: python update_record_data.py\n")
    f.write("window.RECORD_DATA = " + json.dumps(rows, separators=(",", ":")) + ";\n")

print("wrote %s (%d points, last: %s port %+.1f%% spy %+.1f%%)" % (OUT, len(rows), rows[-1][0], rows[-1][1], rows[-1][2]))
