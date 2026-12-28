import shutil
import subprocess

tool = shutil.which("nvidia-smi")
if tool:
    ask = [tool, "--query-gpu=name,memory.total,memory.used", "--format=csv,noheader"]
    print(subprocess.run(ask, capture_output=True, text=True).stdout.strip())
else:
    print("No GPU here. In Colab: Runtime, Change runtime type, T4 GPU.")
