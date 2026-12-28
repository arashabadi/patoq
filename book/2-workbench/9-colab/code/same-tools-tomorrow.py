from importlib.metadata import PackageNotFoundError, version

wanted = {"numpy": "2", "pandas": "2", "scipy": "1", "a-package-that-is-not-here": "1"}
missing = []
for name, first in wanted.items():
    try:
        same = version(name).split(".")[0] == first
        print(f"{name}: {'ready' if same else 'another version, look at the numbers twice'}")
    except PackageNotFoundError:
        missing.append(name)
assert len(missing) == 1
print("in the first cell write: %pip install -q", " ".join(missing))
