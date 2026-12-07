
import pandas as pd
import mlflow

from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    recall_score,
    precision_score,
    roc_auc_score,
    f1_score,
    accuracy_score
)
from xgboost import XGBClassifier


def split_data(
    df: pd.DataFrame,
    target_col: str = "Churn"
):
    """
    Split the dataset into training, validation, and test sets.

    64% training, 16% validation, 20% test.
    """
    X = df.drop(columns=[target_col])
    y = df[target_col]

    # First split: development data and test data
    X_dev, X_test, y_dev, y_test = train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=21,
        stratify=y
    )

    # Second split: training and validation data
    X_train, X_val, y_train, y_val = train_test_split(
        X_dev,
        y_dev,
        test_size=0.2,
        random_state=21,
        stratify=y_dev
    )

    return X_train, X_val, X_test, y_train, y_val, y_test


def train_model(
    X_train: pd.DataFrame,
    y_train: pd.Series,
    X_val: pd.DataFrame,
    y_val: pd.Series,
    params: dict,
    preprocessor,
    threshold: float = 0.6
):
    """
    Train the selected XGBoost model, evaluate it on validation data,
    and track the training run with MLflow.
    """

    # 1. Initialize the model using the selected hyperparameters
    model = XGBClassifier(
        **params,
        random_state=21,
        n_jobs=1,
        eval_metric="logloss"
    )

    # 2. Configure the MLflow experiment
    mlflow.set_experiment("Telco-Churn")

    with mlflow.start_run(run_name="XGBoost-Training"):

        # 3. Train the model
        model.fit(X_train, y_train)

        # 4. Predict probabilities on validation data
        y_pred_proba = model.predict_proba(X_val)[:, 1]

        # 5. Apply the selected classification threshold
        y_pred = (y_pred_proba >= threshold).astype(int)

        # 6. Calculate validation metrics
        metrics = {
            "accuracy": accuracy_score(y_val, y_pred),
            "precision": precision_score(
                y_val, y_pred, zero_division=0
            ),
            "recall": recall_score(
                y_val, y_pred, zero_division=0
            ),
            "f1_score": f1_score(
                y_val, y_pred, zero_division=0
            ),
            "roc_auc": roc_auc_score(y_val, y_pred_proba)
        }

        # 7. Log model parameters and threshold
        mlflow.log_params({
            **params,
            "random_state": 21,
            "n_jobs": 1,
            "eval_metric": "logloss",
            "threshold": threshold
        })

        # 8. Log validation metrics
        mlflow.log_metrics(metrics)

        # 9. Log the training dataset
        training_data = X_train.copy()
        training_data["Churn"] = y_train

        train_ds = mlflow.data.from_pandas(
            training_data,
            source="telco_churn_training_data"
        )
        mlflow.log_input(train_ds, context="training")

        # 10. Log the preprocessing transformer
        mlflow.sklearn.log_model(
            sk_model=preprocessor,
            name="preprocessor"
        )

        # 11. Log the trained XGBoost model
        mlflow.xgboost.log_model(
            model,
            name="xgboost_model"
        )

    return model, metrics
