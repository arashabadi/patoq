# Save this as "Dockerfile" beside a file called analysis.py, then:
#   docker build -t my-analysis:1.0 .
#   docker run --rm -v "$PWD":/work -w /work my-analysis:1.0
FROM python:3.12-slim
RUN pip install --no-cache-dir numpy==2.2.3 pandas==2.2.3
COPY analysis.py /app/analysis.py
CMD ["python", "/app/analysis.py"]
