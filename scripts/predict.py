
from pathlib import Path

import joblib
import pandas as pd


# 1. Define project paths
PROJECT_ROOT = Path(__file__).resolve().parents[1]
ARTIFACTS_DIR = PROJECT_ROOT / "artifacts"

MODEL_PATH = ARTIFACTS_DIR / "xgboost_model.pkl"
PREPROCESSOR_PATH = ARTIFACTS_DIR / "preprocessor.pkl"


def load_artifacts():
    """Load the trained model and preprocessing transformer."""

    model = joblib.load(MODEL_PATH)
    preprocessor = joblib.load(PREPROCESSOR_PATH)

    return model, preprocessor


def predict_churn(customer_data: pd.DataFrame):
    """
    Predict churn for a new customer.

    Input must contain the same raw feature columns
    used during model training.
    """

    model, preprocessor = load_artifacts()

    # Transform raw customer data
    customer_transformed = preprocessor.transform(customer_data)

    # Predict churn probability
    churn_probability = model.predict_proba(
        customer_transformed
    )[:, 1]

    # Apply the selected threshold
    threshold = 0.60
    prediction = (churn_probability >= threshold).astype(int)

    return prediction, churn_probability


if __name__ == "__main__":

    # Example new customer
    customer = pd.DataFrame([{
        "gender": "Female",
        "SeniorCitizen": 0,
        "Partner": "Yes",
        "Dependents": "No",
        "tenure": 2,
        "PhoneService": "Yes",
        "MultipleLines": "No",
        "InternetService": "Fiber optic",
        "OnlineSecurity": "No",
        "OnlineBackup": "Yes",
        "DeviceProtection": "No",
        "TechSupport": "No",
        "StreamingTV": "No",
        "StreamingMovies": "No",
        "Contract": "Month-to-month",
        "PaperlessBilling": "Yes",
        "PaymentMethod": "Electronic check",
        "MonthlyCharges": 85.7,
        "TotalCharges": 171.4
    }])

    prediction, probability = predict_churn(customer)

    print("\n========== CUSTOMER CHURN PREDICTION ==========")
    print(f"Churn probability: {probability[0]:.2%}")

    if prediction[0] == 1:
        print("Prediction: Customer is likely to churn.")
    else:
        print("Prediction: Customer is unlikely to churn.")
