# pandas 1.5.3 was never built for Python 3.12, so this fails. Read the message
conda create -y -n old -c conda-forge python=3.12 pandas=1.5.3 || echo "they cannot live together"

# Two versions, two rooms
conda create -y -n old -c conda-forge python=3.11 pandas=1.5.3
conda create -y -n new -c conda-forge python=3.12 pandas=2.2.3

for room in old new; do
    conda run -n "$room" python -c "import sys, pandas; print(sys.version.split()[0], pandas.__version__)"
done
