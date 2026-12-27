# A tiny workflow manager: do a step only when its input or its text has changed
import hashlib
import json
import pathlib
import tempfile

folder = pathlib.Path(tempfile.mkdtemp())
(folder / "reads.txt").write_text("GATTACA\nGGNNCC\nTTTTAA\n")
diary = {}

steps = [
    ("check",  "reads.txt",  "clean.txt",  lambda t, v: "\n".join(r for r in t.split() if "N" not in r)),
    ("count",  "clean.txt",  "counts.txt", lambda t, v: json.dumps({r: len(r) if v == 1 else r.count("G") + r.count("C") for r in t.split()})),
    ("report", "counts.txt", "report.txt", lambda t, v: f"{len(json.loads(t))} good reads"),
]

def run(versions):
    for name, source, target, work in steps:
        text = (folder / source).read_text()
        version = versions.get(name, 1)
        mark = hashlib.sha256(f"{name}{version}{text}".encode()).hexdigest()
        if diary.get(name) == mark:
            print(f"  {name}: already done")
            continue
        (folder / target).write_text(work(text, version))
        diary[name] = mark
        print(f"  {name}: running")

print("first run");                      run({})
print("again");                          run({})
print("count G and C instead");         run({"count": 2})
print((folder / "report.txt").read_text())
