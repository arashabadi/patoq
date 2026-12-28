# Only in Colab. A window asks whether this notebook may open your Drive
from google.colab import drive
drive.mount("/content/drive")

# One packed file travels faster than ten thousand small ones
!mkdir -p work && tar -xzf /content/drive/MyDrive/project/samples.tar.gz -C work

# ... your work in the folder work/ ...

!cp work/result.h5ad /content/drive/MyDrive/project/
drive.flush_and_unmount()
