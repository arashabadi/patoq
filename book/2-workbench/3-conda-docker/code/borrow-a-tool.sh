IMAGE=quay.io/biocontainers/samtools:1.21--h50ea8bc_0
docker run --rm "$IMAGE" samtools --version | head -2

# The digest names exactly this image for ever. Write it in your methods
docker image inspect --format '{{index .RepoDigests 0}}' "$IMAGE"
