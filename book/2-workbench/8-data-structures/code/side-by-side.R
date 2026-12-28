suppressPackageStartupMessages({ library(SeuratObject); library(anndataR) })

counts <- Matrix::Matrix(c(4,0,6, 0,3,2, 8,0,2, 1,5,4), nrow = 3, sparse = TRUE,
  dimnames = list(c("CD3E", "MS4A1", "LYZ"), c("c1", "c2", "c3", "c4")))
obj <- CreateSeuratObject(counts)
obj[["RNA"]]$data <- log1p(obj[["RNA"]]$counts)

# Say nothing, and the big table X of AnnData stays empty
cat("X without a word from you:", if (is.null(as_AnnData(obj)$X)) "empty" else "full", "\n")

adata <- as_AnnData(obj, x_mapping = "data", layers_mapping = c(counts = "counts"))
print(adata)
cat("Seurat, genes x cells: ", dim(obj), "\n")
cat("AnnData, cells x genes:", dim(adata), "\n")

back <- adata$as_Seurat(x_mapping = "data", layers_mapping = c(counts = "counts"))
same <- identical(as.matrix(back[["RNA"]]$counts), as.matrix(obj[["RNA"]]$counts))
cat("the counts after there and back:", if (same) "the same" else "changed", "\n")
