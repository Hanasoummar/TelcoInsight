import joblib
from pathlib import Path

import pandas as pd

from src.data.load_data import load_data
from src.data.preprocess import preprocess_data
from src.features.build_features import build_preprocessor
from src.utils.validate_data import validate_data
from src.models.train import split_data, train_model
from src.models.tune import tune_model
from src.models.evaluate import (
    evaluate_model,
    export_evaluation_data
)


# ==========================================
# 1. Project configuration
# ==========================================

PROJECT_ROOT = Path(__file__).resolve().parents[1]

DATA_PATH = PROJECT_ROOT / "data" / "raw" / "Telco-Customer-Churn_data.csv"

TARGET_COL = "Churn"
THRESHOLD = 0.6
EVALUATION_OUTPUT_PATH = (
    PROJECT_ROOT
    / "frontend"
    / "src"
    / "data"
    / "evaluation.json"
)

# Set True to run RandomizedSearchCV.
# Set False to use the previously selected parameters.
RUN_TUNING = False

N_ITER = 10

# Best parameters selected from notebook experiments
BEST_PARAMS = {
    "subsample": 0.8,
    "scale_pos_weight": 2.7,
    "n_estimators": 500,
    "min_child_weight": 1,
    "max_depth": 2,
    "learning_rate": 0.03,
    "colsample_bytree": 0.7
}


# ==========================================
# 2. Main pipeline
# ==========================================

def main():

    print("\n========== TELCO CHURN PIPELINE ==========\n")

    # Step 1: Load raw data
    print("Step 1: Loading data...")

    df = load_data(DATA_PATH)

    print(f"Dataset loaded successfully: {df.shape}")

    # Step 2: Validate raw data
    print("\nStep 2: Validating raw data...")

    is_valid, failed_expectations = validate_data(df)

    if not is_valid:
        raise ValueError(
            f"Data validation failed: {failed_expectations}"
        )

    print("Data validation passed.")

    # Step 3: Preprocess data
    print("\nStep 3: Preprocessing data...")

    df = preprocess_data(
        df,
        target_col=TARGET_COL
    )

    print(f"Preprocessed dataset shape: {df.shape}")

    # Step 4: Split data BEFORE feature transformation
    print("\nStep 4: Splitting data...")

    (
        X_train,
        X_val,
        X_test,
        y_train,
        y_val,
        y_test
    ) = split_data(
        df,
        target_col=TARGET_COL
    )

    print(f"Training set:   {X_train.shape}")
    print(f"Validation set: {X_val.shape}")
    print(f"Test set:       {X_test.shape}")

    # Step 5: Build and fit preprocessing transformer
    print("\nStep 5: Building preprocessing transformer...")

    preprocessor = build_preprocessor(X_train)

    # Fit ONLY on training data
    X_train_transformed = preprocessor.fit_transform(X_train)

    # Transform validation and test data using the fitted transformer
    X_val_transformed = preprocessor.transform(X_val)
    X_test_transformed = preprocessor.transform(X_test)

    # Retrieve transformed feature names
    feature_names = preprocessor.get_feature_names_out()

    # Convert transformed arrays into DataFrames
    X_train = pd.DataFrame(
        X_train_transformed,
        columns=feature_names,
        index=X_train.index
    )

    X_val = pd.DataFrame(
        X_val_transformed,
        columns=feature_names,
        index=X_val.index
    )

    X_test = pd.DataFrame(
        X_test_transformed,
        columns=feature_names,
        index=X_test.index
    )

    print(f"Transformed training set:   {X_train.shape}")
    print(f"Transformed validation set: {X_val.shape}")
    print(f"Transformed test set:       {X_test.shape}")

    # Step 6: Hyperparameter tuning or reuse selected parameters
    print("\nStep 6: Hyperparameter tuning...")

    if RUN_TUNING:

        best_params, search = tune_model(
            X_train,
            y_train,
            n_iter=N_ITER
        )

        print("\nBest hyperparameters found:")
        print(best_params)

    else:

        best_params = BEST_PARAMS

        print("Using previously selected hyperparameters:")
        print(best_params)

    # Step 7: Train selected model and track with MLflow
    print("\nStep 7: Training XGBoost model...")

    model, val_metrics = train_model(
        X_train=X_train,
        y_train=y_train,
        X_val=X_val,
        y_val=y_val,
        params=best_params,
        preprocessor=preprocessor,
        threshold=THRESHOLD
    )

    print("\nValidation metrics:")

    for metric, value in val_metrics.items():
        print(f"{metric}: {value:.4f}")

    # Step 8: Evaluate on untouched test data
    print("\nStep 8: Evaluating final model...")

    test_metrics, y_pred, y_pred_proba = evaluate_model(
        model=model,
        X_test=X_test,
        y_test=y_test,
        threshold=THRESHOLD
    )

    # Export evaluation data for frontend charts
    export_evaluation_data(
        y_test=y_test,
        y_pred_proba=y_pred_proba,
        output_path=EVALUATION_OUTPUT_PATH,
        threshold=THRESHOLD
    )

    # Step 9: Save model and preprocessing transformer
    print("\nStep 9: Saving artifacts...")

    ARTIFACTS_DIR = PROJECT_ROOT / "artifacts"
    ARTIFACTS_DIR.mkdir(parents=True, exist_ok=True)

    joblib.dump(
        model,
        ARTIFACTS_DIR / "xgboost_model.pkl"
    )

    joblib.dump(
        preprocessor,
        ARTIFACTS_DIR / "preprocessor.pkl"
    )

    print("Model and preprocessor saved successfully.")

    print("\n========== PIPELINE COMPLETED ==========")

    return model, preprocessor, val_metrics, test_metrics
# ==========================================

if __name__ == "__main__":
    main()
