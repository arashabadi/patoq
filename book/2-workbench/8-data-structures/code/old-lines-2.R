suppressPackageStartupMessages(library(SeuratObject))

counts <- Matrix::Matrix(c(4,0,6, 0,3,2), nrow = 3, sparse = TRUE, dimnames = list(c("CD3E", "MS4A1", "LYZ"), c("c1", "c2")))
obj <- CreateSeuratObject(counts)

first <- function(text) paste(head(strsplit(text, "\n")[[1]], 2), collapse = " ")
says <- function(line) tryCatch({ eval(parse(text = line)); "works" }, error = function(e) first(conditionMessage(e)))
for (line in c('obj@assays$RNA@counts',
               'GetAssayData(obj, slot = "counts")',
               'GetAssayData(obj, layer = "counts")',
               'obj[["RNA"]]$counts')) {
  cat(line, "\n   ", says(line), "\n")
}
