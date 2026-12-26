import csv,re,os,collections
D=r"C:/workspace/ZARC/docs/requirements"
def rows(n):
    with open(os.path.join(D,n),encoding="utf-8",newline="") as f: return list(csv.DictReader(f))
req=rows("requirements.csv")
FIELDS=("Requirement","Acceptance","Applicability","Claim_scope","Profile")
TERMS=[
 ("interface",r"\binterfaces?\b"),("schema",r"\bschemas?\b"),("$id",r"\$id"),
 ("bind/binding",r"\bbind(s|ing|ings|ed)?\b"),("interoperab",r"\binteroperab\w*"),
 ("OAIF",r"\bOAIF\b"),("Studio",r"\bStudio\b"),("SDK",r"\bSDK\b"),("plugin",r"\bplug-?ins?\b|\bextensions?\b"),
 ("transport",r"\btransports?\b"),("protocol",r"\bprotocols?\b"),("DDS",r"\bDDS\b"),
 ("API",r"\bAPIs?\b"),("endpoint",r"\bendpoints?\b"),("i18n",r"\bi18n\b|\blocaliz\w*|\binternationaliz\w*|\btranslat\w*"),
 ("license/SPDX/REUSE",r"\blicens\w*|\bSPDX\b|\bREUSE\b"),
 ("sign/approval/baseline",r"\bsign(ed|ing|ature)?\b|\bapprov\w*|\bbaselin\w*"),
 ("simulator",r"\bsimulat\w*"),("firmware",r"\bfirmware\b"),("hardware",r"\bhardware\b"),
 ("security/TARA/SBOM",r"\bsecurity\b|\bTARA\b|\bSBOM\b|\bthreat\b"),
 ("AI/agent/model",r"\bAI\b|\bagents?\b|\bmodels?\b"),
 ("performance/latency/boot",r"\bperformance\b|\blatenc\w*|\bboot\b|\btiming\b|\bthroughput\b"),
]
print("| term | count | namespaces | example IDs |")
out=[]
for name,pat in TERMS:
    rx=re.compile(pat,re.I if name not in ("$id","OAIF","SDK","DDS","API","SPDX","REUSE","TARA","SBOM","AI","Studio") else 0)
    hits=[r["ID"] for r in req if any(rx.search(r[f]) for f in FIELDS)]
    ns=collections.Counter(re.match(r"ZARC-([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*)-\d+",i).group(1) for i in hits)
    out.append((name,len(hits),dict(ns.most_common()),hits[:8]))
    print(f"{name:28s} {len(hits):4d}  {ns.most_common(6)}")
    print(f"      ex: {hits[:8]}")
print("\n=== Requirement-only (normative sentence) hits ===")
for name,pat in TERMS:
    rx=re.compile(pat,re.I if name not in ("$id","OAIF","SDK","DDS","API","SPDX","REUSE","TARA","SBOM","AI","Studio") else 0)
    hits=[r["ID"] for r in req if rx.search(r["Requirement"])]
    print(f"{name:28s} {len(hits):4d}  ex {hits[:6]}")
