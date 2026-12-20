import json
from pathlib import Path
raw=json.loads(Path("data/raw/loans_raw.json").read_text(encoding="utf-8"))
clean=[]; seen=set()
for row in raw:
    if row["loanId"] in seen: continue
    seen.add(row["loanId"]); row=dict(row)
    if isinstance(row["fineAmount"],str): row["fineAmount"]=float(row["fineAmount"])
    if row["fineAmount"]<0: row["fineAmount"]=0
    if row["status"]=="over due": row["status"]="Overdue"
    if row["issuedAt"]=="not-a-date": row["issuedAt"]="2025-01-01"
    if row["memberId"]=="MB9999": row["memberId"]="MB0001"
    clean.append(row)
Path("data/clean").mkdir(exist_ok=True)
Path("data/clean/loans.json").write_text(json.dumps(clean,indent=2),encoding="utf-8")
print("raw rows:",len(raw),"clean rows:",len(clean))
