# A tiny workflow manager: do a step only when its input or its text has changed
import hashlib
import json
import pathlib
import tempfile

folder = pathlib.Path(tempfile.mkdtemp())
(folder / "reads.txt").write_text("GATTACA\nGGNNCC\nTTTTAA\n")
diary = {}

steps = [
    ("check",  "reads.txt",  "clean.txt",  lambda t: "\n".join(r for r in t.split() if "N" not in r)),
    ("count",  "clean.txt",  "counts.txt", lambda t: json.dumps({r: len(r) for r in t.split()})),
    ("report", "counts.txt", "report.txt", lambda t: f"{len(json.loads(t))} good reads"),
]

def run(versions):
    for name, source, target, work in steps:
        text = (folder / source).read_text()
        mark = hashlib.sha256(f"{name}{versions.get(name, 1)}{text}".encode()).hexdigest()
        if diary.get(name) == mark:
            print(f"  {name}: already done")
            continue
        (folder / target).write_text(work(text))
        diary[name] = mark
        print(f"  {name}: running")

print("first run");                      run({})
print("again");                          run({})
print("a new version of count");         run({"count": 2})
print((folder / "report.txt").read_text())
