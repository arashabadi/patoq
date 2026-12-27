# Write down what an answer depends on: tools, versions, data and the starting number
import hashlib
import json
import platform
import random
from importlib import metadata

data = "sample,count\nmouse_1,12\nmouse_2,7\n"
seed = 42

def version(tool):
    try:
        return metadata.version(tool)
    except metadata.PackageNotFoundError:
        return "not installed"

random.seed(seed)
record = {
    "python": platform.python_version(),
    "tools": {tool: version(tool) for tool in ("numpy", "pandas")},
    "data": hashlib.sha256(data.encode()).hexdigest()[:12],
    "seed": seed,
    "answer": round(random.gauss(0, 1), 4),
}
print(json.dumps(record, indent=2))
