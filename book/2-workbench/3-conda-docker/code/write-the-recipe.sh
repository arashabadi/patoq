# Tear the old room down, then build it from the recipe. That is the test
conda env remove -y -n align || true
conda env create -f environment.yml

# Changed the recipe? Bring the room up to date
conda env update -f environment.yml --prune

# The other way: write the recipe of a room you already have
conda env export -n align --from-history > environment-short.yml    # only what you asked for
conda list -n align --explicit > align-exact.txt                    # every package, for this system only
