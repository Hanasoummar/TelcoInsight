
"""
Inference pipeline for Telco Customer Churn.

Responsibilities:
1. Load the trained XGBoost model and fitted preprocessor.
2. Prepare raw customer input.
3. Apply the same preprocessing used during training.
4. Generate churn predictions and probabilities.
"""

from pathlib import Path

import joblib
import pandas as pd


# ==================================================
# 1. CONFIGURATION
# ==================================================

PROJECT_ROOT = Path(__file__).resolve().parents[2]

ARTIFACTS_DIR = PROJECT_ROOT / "artifacts"

MODEL_PATH = ARTIFACTS_DIR / "xgboost_model.pkl"
PREPROCESSOR_PATH = ARTIFACTS_DIR / "preprocessor.pkl"

THRESHOLD = 0.60


# Raw features expected by the training pipeline
FEATURE_COLUMNS = [
    "gender",
    "SeniorCitizen",
    "Partner",
    "Dependents",
    "tenure",
    "PhoneService",
    "MultipleLines",
    "InternetService",
    "OnlineSecurity",
    "OnlineBackup",
    "DeviceProtection",
    "TechSupport",
    "StreamingTV",
    "StreamingMovies",
    "Contract",
    "PaperlessBilling",
    "PaymentMethod",
    "MonthlyCharges",
    "TotalCharges",
]

NUMERIC_COLUMNS = [
    "SeniorCitizen",
    "tenure",
    "MonthlyCharges",
    "TotalCharges",
]


# ==================================================
# 2. LOAD MODEL AND PREPROCESSOR
# ==================================================

def load_artifacts():

    if not MODEL_PATH.exists():
        raise FileNotFoundError(
            f"Model not found: {MODEL_PATH}"
        )

    if not PREPROCESSOR_PATH.exists():
        raise FileNotFoundError(
            f"Preprocessor not found: {PREPROCESSOR_PATH}"
        )

    model = joblib.load(MODEL_PATH)
    preprocessor = joblib.load(PREPROCESSOR_PATH)

    return model, preprocessor


model, preprocessor = load_artifacts()


# ==================================================
# 3. PREPARE CUSTOMER INPUT
# ==================================================

def prepare_input(input_data: dict) -> pd.DataFrame:
    """
    Convert raw customer information into a DataFrame
    with the exact raw feature columns expected by training.
    """

    df = pd.DataFrame([input_data])

    # Check required features
    missing_columns = set(FEATURE_COLUMNS) - set(df.columns)

    if missing_columns:
        raise ValueError(
            f"Missing required features: {sorted(missing_columns)}"
        )

    # Keep only features used during training
    df = df[FEATURE_COLUMNS].copy()

    # Convert numerical columns to numeric types
    for column in NUMERIC_COLUMNS:
        df[column] = pd.to_numeric(
            df[column],
            errors="raise"
        )

    return df


# ==================================================
# 4. GENERATE PREDICTION
# ==================================================

def predict(input_data: dict) -> dict:

    # Prepare raw customer data
    df = prepare_input(input_data)

    # Apply the fitted preprocessor
    X_processed = preprocessor.transform(df)

    # Obtain probabilities
    probabilities = model.predict_proba(X_processed)

    # Find the positive class index
    positive_class_index = list(model.classes_).index(1)

    # Extract churn probability
    churn_probability = float(
        probabilities[0, positive_class_index]
    )

    # Apply threshold
    prediction = int(churn_probability >= THRESHOLD)

    # Convert prediction into readable text
    result = (
        "Likely to churn"
        if prediction == 1
        else "Not likely to churn"
    )

    return {
        "prediction": prediction,
        "result": result,
        "churn_probability": round(churn_probability, 4),
        "risk_level": "High" if prediction == 1 else "Low",
        "threshold": THRESHOLD
    }
    """
    Generate a churn prediction for one customer.

    Returns:
        Prediction, churn probability and risk level.
    """

    try:
        # Prepare raw customer data
        df = prepare_input(input_data)

        # Apply the fitted training preprocessor
        X_processed = preprocessor.transform(df)

        # Obtain churn probability
        probabilities = model.predict_proba(X_processed)

        # Find the probability corresponding to class 1
        positive_class_index = list(model.classes_).index(1)

        churn_probability = float(
            probabilities[0, positive_class_index]
        )

        # Apply the selected decision threshold
        prediction = int(
            churn_probability >= THRESHOLD
        )

        # Convert prediction into readable output
        result = (
            "Likely to churn"
            if prediction == 1
            else "Not likely to churn"
        )

        return {
            "prediction": prediction,
            "result": result,
            "churn_probability": round(churn_probability, 4),
            "risk_level": (
                "High" if prediction == 1 else "Low"
            ),
            "threshold": THRESHOLD
        }

    except Exception as e:
        raise RuntimeError(
            f"Churn prediction failed: {e}"
        ) from e
