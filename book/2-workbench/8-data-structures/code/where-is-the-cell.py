import anndata as ad
import geopandas as gpd
import numpy as np
import pandas as pd
import spatialdata as sd
from shapely import Point
from spatialdata.models import Image2DModel, PointsModel, ShapesModel, TableModel

photo = Image2DModel.parse(np.zeros((1, 20, 20)), dims=("c", "y", "x"))
molecules = PointsModel.parse(pd.DataFrame({"x": [4, 5, 12, 8], "y": [5, 6, 6, 13], "gene": ["CD3E", "CD3E", "LYZ", "LYZ"]}))
outlines = ShapesModel.parse(gpd.GeoDataFrame(
    {"radius": [3, 3, 3]}, geometry=[Point(5, 5), Point(12, 6), Point(8, 14)], index=["c1", "c2", "c3"]))

# The table is an ordinary AnnData. Two columns say to which outline each row belongs
counts = ad.AnnData(np.array([[2, 0], [0, 1], [0, 1]]), var=pd.DataFrame(index=["CD3E", "LYZ"]),
                    obs=pd.DataFrame({"where": pd.Categorical(["cells"] * 3), "cell": ["c1", "c2", "c3"]}, index=["c1", "c2", "c3"]))
counts = TableModel.parse(counts, region="cells", region_key="where", instance_key="cell")

tissue = sd.SpatialData(images={"photo": photo}, points={"molecules": molecules}, shapes={"cells": outlines}, tables={"counts": counts})
corner = tissue.query.bounding_box(axes=("x", "y"), min_coordinate=[0, 0], max_coordinate=[10, 10], target_coordinate_system="global")

print(corner)
print("rows left in the table:", list(corner["counts"].obs["cell"]))
