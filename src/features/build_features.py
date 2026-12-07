
import pandas as pd

from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder


def build_preprocessor(X: pd.DataFrame) -> ColumnTransformer:
    """
    Build a preprocessing transformer for numerical and categorical features.

    Numerical features are passed through unchanged.
    Categorical features are one-hot encoded.

    The transformer must be fitted only on training data.
    """

    # 1. Identify numerical and categorical columns
    numerical_cols = X.select_dtypes(
        include=["number"]
    ).columns.tolist()

    categorical_cols = X.select_dtypes(
        include=["object", "category", "string"]
    ).columns.tolist()

    # 2. Define redundant categories to remove
    redundant_categories = {
        "OnlineSecurity": "No internet service",
        "OnlineBackup": "No internet service",
        "DeviceProtection": "No internet service",
        "TechSupport": "No internet service",
        "StreamingTV": "No internet service",
        "StreamingMovies": "No internet service",
        "MultipleLines": "No phone service"
    }

    # 3. Select the category to drop for each categorical feature
    drop_categories = []

    for col in categorical_cols:

        values = sorted(X[col].dropna().unique())

        if col in redundant_categories:
            category_to_drop = redundant_categories[col]

            if category_to_drop in values:
                drop_categories.append(category_to_drop)
            else:
                drop_categories.append(values[0])

        else:
            
            drop_categories.append(values[0])

    # 4. Define the categorical encoder
    categorical_encoder = OneHotEncoder(
        drop=drop_categories,
        handle_unknown="ignore",
        sparse_output=False
    )

    # 5. Combine numerical and categorical transformations
    preprocessor = ColumnTransformer(
        transformers=[
            (
                "numerical",
                "passthrough",
                numerical_cols
            ),
            (
                "categorical",
                categorical_encoder,
                categorical_cols
            )
        ],
        remainder="drop",
        verbose_feature_names_out=False
    )

    return preprocessor
