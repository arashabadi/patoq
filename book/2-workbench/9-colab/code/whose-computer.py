import re

# In Colab, read the real one with: report = open("/proc/meminfo").read()
report = """MemTotal:       13286956 kB
MemFree:         8210764 kB
MemAvailable:   12101408 kB"""


def gigabytes(name):
    kilobytes = int(re.search(rf"{name}:\s+(\d+)", report)[1])
    return kilobytes / 1024**2


table = 100_000 * 30_000 * 8 / 1024**3
assert gigabytes("MemAvailable") < gigabytes("MemTotal")
print(f"memory: {gigabytes('MemTotal'):.1f} GB, still free to use: {gigabytes('MemAvailable'):.1f}")
print(f"the table needs {table:.1f} GB:", "it fits" if table < gigabytes("MemAvailable") else "the session will crash")
