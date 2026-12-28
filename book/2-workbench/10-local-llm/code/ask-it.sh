# This needs Ollama: https://ollama.com. It downloads 3.3 GB, once
ollama pull qwen3.5:4b
ollama run qwen3.5:4b "Explain in one sentence what a UMI is."

# The same from a program: a fixed form, no luck, and enough room for the text
curl -s http://localhost:11434/api/generate -d '{
  "model": "qwen3.5:4b",
  "prompt": "Markers: CD3D, CD3E. Which cell type? Answer as JSON with the key cell_type.",
  "format": "json", "stream": false,
  "options": {"temperature": 0, "seed": 0, "num_ctx": 8192}
}'
