import numpy as np

# Rows are cells, columns are genes. That is the habit in Python
counts = np.array([[4, 0, 1],
                   [0, 3, 2],
                   [8, 0, 2]])
print("shape:", counts.shape)
print("total of each cell:", counts.sum(axis=1))   # along the columns: one number for each row
print("total of each gene:", counts.sum(axis=0))   # down the rows: one number for each column

right = counts / counts.sum(axis=1, keepdims=True)
wrong = counts / counts.sum(axis=1)                 # no error, because this table is square
print("shares of a cell add up to:", right.sum(axis=1).round(2), "and, wrong:", wrong.sum(axis=1).round(2))
