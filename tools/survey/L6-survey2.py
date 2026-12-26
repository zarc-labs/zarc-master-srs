import csv,re,os,collections
D=r"C:/workspace/ZARC/docs/requirements"
def rows(n):
    with open(os.path.join(D,n),encoding="utf-8",newline="") as f: return list(csv.DictReader(f))
req=rows("requirements.csv"); needs=rows("needs.csv"); cl=rows("clauses.csv")
voc=rows("vocabulary.csv"); tr=rows("trace.csv"); mp=rows("requirement-id-mapping.csv")
print("=== B: parent chains / depth ===")
# Parent points to a NEED, so requirement->need depth is 1. Check cycles & depth on requirement ID space
ids={r["ID"] for r in req}
p2req=[r for r in req if r["Parent"] in ids]
print("rows whose Parent is itself a requirement ID:",len(p2req))
print("rows whose Parent is a need id:",sum(1 for r in req if r["Parent"] in {n["ID"] for n in needs}))
print("needs total",len(needs),"used as Parent:",len({r["Parent"] for r in req}))
unused=[n["ID"] for n in needs if n["ID"] not in {r["Parent"] for r in req}]
print("needs never first-parent:",unused)
print("needs referenced anywhere in Stakeholder_needs:",len({x for r in req for x in r["Stakeholder_needs"].split(";")}))
print("max needs per req:",max(len(r["Stakeholder_needs"].split(';')) for r in req),"distribution",collections.Counter(len(r['Stakeholder_needs'].split(';')) for r in req))
print("\n=== clause parent depth ===")
print("clause rows",len(cl),"distinct parents",len({c['Parent_ID'] for c in cl}))
print("parents not in req:",[c['Parent_ID'] for c in cl if c['Parent_ID'] not in ids])
print("clause scope dist",collections.Counter(c['Scope'] for c in cl))
print("suffix numbering",collections.Counter(c['Clause_ID'].rsplit('.',1)[1] for c in cl))
print("max clauses on one parent",collections.Counter(c['Parent_ID'] for c in cl).most_common(5))
print("needs id pattern",collections.Counter(bool(re.fullmatch(r"N\d\d",n['ID'])) for n in needs))
print("\n=== C: vocabulary ===")
print("Kind dist",collections.Counter(v['Kind'] for v in voc))
act=[v for v in voc if v['Kind']=='activation']; q=[v for v in voc if v['Kind']=='qualifier']
print("activation",len(act),"qualifier",len(q))
print("conditions NOT starting SELECTED: but Kind=activation:",[v['Condition'] for v in act if not v['Condition'].startswith('SELECTED:')])
print("\nQUALIFIERS:")
for v in q: print("   ",v['Condition'],"|",v['Meaning'][:90])
print("\nACTIVATION (first 130):")
for v in act: print("   ",v['Condition'],"|",v['Meaning'][:80])
