import csv,re,os,collections
D=r"C:/workspace/ZARC/docs/requirements"
def rows(n):
    with open(os.path.join(D,n),encoding="utf-8",newline="") as f: return list(csv.DictReader(f))
req=rows("requirements.csv"); mp=rows("requirement-id-mapping.csv")
inherited={m["Old_ID"] for m in mp}
NEW=[r for r in req if r["ID"] not in inherited]
print("new rows (not an Old_ID):",len(NEW),"namespaces:",collections.Counter(re.match(r"ZARC-([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*)-\d+",r["ID"]).group(1) for r in NEW).most_common())
TERMS=[
 ("interface",r"\binterfaces?\b"),("schema",r"\bschemas?\b"),("dollar-id",re.escape("$id")),
 ("bind/binding",r"\bbind(s|ing|ings|ed)?\b"),("interoperab",r"\binteroperab\w*"),
 ("OAIF",r"OAIF"),("Studio",r"Studio"),("SDK",r"SDK"),("plugin/extension",r"plug-?ins?|extensions?"),
 ("transport",r"\btransports?\b"),("protocol",r"\bprotocols?\b"),("DDS",r"DDS"),
 ("API",r"\bAPIs?\b"),("endpoint",r"\bendpoints?\b"),("i18n/localisation",r"i18n|localiz|internationaliz|translat|locale"),
 ("license/SPDX/REUSE",r"licens|SPDX|REUSE|copyright"),
 ("sign/approve/baseline",r"\bsign(s|ed|ing|ature)?\b|approv|baselin"),
 ("simulator",r"simulat"),("firmware",r"firmware"),("hardware",r"hardware"),
 ("security/TARA/SBOM",r"security|TARA|SBOM|threat|cyber"),
 ("AI/agent/model",r"\bAI\b|agents?|\bmodels?\b|LLM"),
 ("perf/latency/boot",r"performance|latenc|boot|timing|throughput|deadline|budget"),
]
print("\n| term | rows (Requirement-only) | rows (any field) | namespaces of Requirement-only | new/inherited |")
for name,pat in TERMS:
    rx=re.compile(pat,re.I)
    hard=[r["ID"] for r in req if rx.search(r["Requirement"])]
    soft=[r["ID"] for r in req if any(rx.search(r[f]) for f in ("Requirement","Acceptance","Applicability","Claim_scope","Profile","Requirement"))]
    ns=collections.Counter(re.match(r"ZARC-([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*)-\d+",i).group(1) for i in hard)
    newc=sum(1 for i in hard if i not in inherited)
    print(f"| {name} | {len(hard)} | {len(soft)} | {ns.most_common(5)} | new {newc} / inherited {len(hard)-newc} |")
    print(f"    hard ids: {hard[:10]}")
