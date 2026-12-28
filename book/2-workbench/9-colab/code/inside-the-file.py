import json

text = """{
 "nbformat": 4, "nbformat_minor": 5,
 "metadata": {"kernelspec": {"name": "python3", "display_name": "Python 3"}},
 "cells": [
  {"cell_type": "markdown", "id": "a1", "metadata": {}, "source": "# My first question"},
  {"cell_type": "code", "id": "b2", "metadata": {}, "execution_count": 7,
   "source": "print(len(patients))",
   "outputs": [{"output_type": "stream", "name": "stdout", "text": "12"}]}
 ]
}"""
notebook = json.loads(text)

for cell in notebook["cells"]:
    print(cell["cell_type"], "|", cell["source"], "|", len(cell.get("outputs", [])), "output")
for cell in notebook["cells"]:
    if cell["cell_type"] == "code":
        cell["outputs"], cell["execution_count"] = [], None
assert "12" not in json.dumps(notebook)
print("safe to share:", len(json.dumps(notebook)), "letters")
