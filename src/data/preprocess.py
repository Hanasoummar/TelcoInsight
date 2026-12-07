
import pandas as pd


def preprocess_data(
    df: pd.DataFrame,
    target_col: str = "Churn"
) -> pd.DataFrame:
    """
    Clean the raw Telco Customer Churn dataset.

    Operations:
    - Standardize column names.
    - Remove customer identifiers.
    - Convert TotalCharges to numeric.
    - Handle verified missing TotalCharges values.
    - Encode the target variable.
    """

    # Work on a copy to avoid modifying the original DataFrame
    df = df.copy()

    # 1. Standardize column names
    df.columns = df.columns.str.strip()

    # 2. Remove customer identifiers
    id_columns = ["CustomerID", "customerID", "customer_id"]

    df = df.drop(
        columns=[col for col in id_columns if col in df.columns]
    )

    # 3. Convert TotalCharges to numeric
    if "TotalCharges" in df.columns:

        df["TotalCharges"] = pd.to_numeric(
            df["TotalCharges"],
            errors="coerce"
        )

        # In our dataset, missing TotalCharges correspond
        # to customers with tenure = 0 and no churn.
        df["TotalCharges"] = df["TotalCharges"].fillna(0)

    # 4. Encode the target variable
    if target_col in df.columns:

        if (
            pd.api.types.is_object_dtype(df[target_col])
            or pd.api.types.is_string_dtype(df[target_col])
        ):
            df[target_col] = (
                df[target_col]
                .astype("string")
                .str.strip()
                .str.lower()
                .map({"yes": 1, "no": 0})
            )

            if df[target_col].isna().any():
                raise ValueError(
                    f"Unexpected values found in {target_col}"
                )

        df[target_col] = df[target_col].astype(int)

    return df
