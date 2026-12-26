import csv, re, collections, os, json
D=r"C:/workspace/ZARC/docs/requirements"
def rows(n):
    with open(os.path.join(D,n),encoding="utf-8",newline="") as f: return list(csv.DictReader(f))
req=rows("requirements.csv")
cols=list(req[0].keys())
print("ROWS",len(req),"COLS",len(cols))
for c in cols:
    vals=[r[c] for r in req]
    blanks=sum(1 for v in vals if v.strip()=="")
    pad=sum(1 for v in vals if v!=v.strip())
    cnt=collections.Counter(vals)
    print(f"\n### {c}: distinct={len(cnt)} blank={blanks} unpadded={pad}")
    for k,v in cnt.most_common(12 if len(cnt)>12 else len(cnt)):
        print(f"   {v:4d}  {k[:110]!r}")
    if len(cnt)>12: print(f"   ... {len(cnt)-12} more distinct")
# ID namespace
print("\n=== NAMESPACES ===")
ns=collections.Counter(re.match(r"ZARC-([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*)-(\d+)",r["ID"]).group(1) for r in req)
for k,v in ns.most_common(): print(f"   {v:4d}  {k}")
print("total namespaces",len(ns))
pat=collections.Counter(bool(re.fullmatch(r"ZARC-[A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*-[0-9]+",r["ID"])) for r in req)
print("REQ_ID regex fullmatch counts",pat)
