import csv,re,collections
req=list(csv.DictReader(open(r"C:/workspace/ZARC/docs/requirements/requirements.csv",encoding="utf-8",newline="")))
T=[("implementation",r"\bimplement\w*"),("design",r"\bdesign\w*"),("source code",r"\bsource\b"),
   ("governance",r"governan"),("audit",r"\baudit\w*"),("process/workflow",r"process|workflow"),
   ("document/record",r"\bdocument\w*|\brecord\w*"),("CLI",r"\bCLI\b"),("IDE",r"\bIDE\b"),
   ("tool/tooling",r"\btool\w*"),("conformance",r"conformanc"),("profile (word)",r"\bprofiles?\b"),
   ("schema",r"\bschemas?\b"),("binding",r"\bbindings?\b"),("interface",r"\binterfaces?\b"),
   ("extension",r"\bextensions?\b"),("market/commercial",r"commercials?|market|pricing"),
   ("training/support",r"training|tutorial|onboard"),("sim/hil",r"\bHIL\b|simulation"),
   ("signature",r"signature"),("SBOM",r"SBOM"),("TARA",r"TARA"),("certif",r"certif")]
print("| term | Requirement-only | any-field | top namespaces |")
for n,p in T:
    rx=re.compile(p,re.I)
    h=[r["ID"] for r in req if rx.search(r["Requirement"])]
    a=[r["ID"] for r in req if any(rx.search(r[f]) for f in ("Requirement","Acceptance","Applicability","Profile"))]
    ns=collections.Counter(re.match(r"ZARC-([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*)-\d+",i).group(1) for i in h)
    print(f"| {n} | {len(h)} | {len(a)} | {ns.most_common(4)} |")
