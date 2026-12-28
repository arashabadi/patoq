suppressPackageStartupMessages(library(SeuratObject))

counts <- Matrix::Matrix(c(4,0,6, 0,3,2, 8,0,2, 1,5,4), nrow = 3, sparse = TRUE,
  dimnames = list(c("CD3E", "MS4A1", "LYZ"), c("c1", "c2", "c3", "c4")))     # genes in rows
people <- data.frame(donor = c("A", "A", "B", "B"), row.names = colnames(counts))

obj <- CreateSeuratObject(counts, meta.data = people)
obj[["RNA"]]$data <- log1p(obj[["RNA"]]$counts)                              # a second layer of the assay RNA
obj[["ADT"]] <- CreateAssay5Object(counts[1:2, ])                            # a second assay, for proteins

print(obj)
print(obj[[c("nCount_RNA", "donor")]])                                       # two brackets: facts about the cells
cat("assays:", Assays(obj), "  active:", DefaultAssay(obj), "\n")
cat("layers of RNA:", Layers(obj[["RNA"]]), "\n")

# One layer for each donor, and back
obj[["RNA"]] <- split(obj[["RNA"]], f = obj$donor)
cat("split: ", Layers(obj[["RNA"]]), "\n")
obj[["RNA"]] <- JoinLayers(obj[["RNA"]])
cat("joined:", Layers(obj[["RNA"]]), "\n")
