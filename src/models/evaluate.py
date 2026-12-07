import json
from pathlib import Path

from sklearn.metrics import (
    recall_score,
    accuracy_score,
    roc_auc_score,
    precision_score,
    f1_score,
    classification_report,
    confusion_matrix,
    roc_curve
)


def evaluate_model(model, X_test, y_test, threshold=0.6):

    y_pred_proba = model.predict_proba(X_test)[:, 1]
    y_pred = (y_pred_proba >= threshold).astype(int)

    # 2. Calculate evaluation metrics
    accuracy = accuracy_score(y_test, y_pred)
    precision = precision_score(y_test, y_pred, zero_division=0)
    recall = recall_score(y_test, y_pred, zero_division=0)
    f1 = f1_score(y_test, y_pred, zero_division=0)
    roc_auc = roc_auc_score(y_test, y_pred_proba)

    # 3. Display results
    print(f"Evaluation Results - Threshold: {threshold}")
    print("-" * 45)
    print(f"Accuracy:  {accuracy:.4f}")
    print(f"Precision: {precision:.4f}")
    print(f"Recall:    {recall:.4f}")
    print(f"F1-score:  {f1:.4f}")
    print(f"ROC-AUC:   {roc_auc:.4f}")

    print("\nClassification Report:")
    print(classification_report(y_test, y_pred, zero_division=0))

    print("Confusion Matrix:")
    print(confusion_matrix(y_test, y_pred))

    # 4. Return metrics and predictions
    metrics = {
        "accuracy": accuracy,
        "precision": precision,
        "recall": recall,
        "f1_score": f1,
        "roc_auc": roc_auc
    }

    return metrics, y_pred, y_pred_proba


def export_evaluation_data(
    y_test,
    y_pred_proba,
    output_path,
    threshold=0.6
):

   
    y_pred = (y_pred_proba >= threshold).astype(int)

   
    tn, fp, fn, tp = confusion_matrix(y_test, y_pred).ravel()

   
    fpr, tpr, _ = roc_curve(y_test, y_pred_proba)

    evaluation_data = {
        "confusion_matrix": {
            "tn": int(tn),
            "fp": int(fp),
            "fn": int(fn),
            "tp": int(tp)
        },
        "roc_curve": {
            "fpr": [round(float(v), 4) for v in fpr],
            "tpr": [round(float(v), 4) for v in tpr]
        }
    }

    # 5. Export JSON
    output_path = Path(output_path)
    output_path.parent.mkdir(parents=True, exist_ok=True)

    with output_path.open("w", encoding="utf-8") as file:
        json.dump(evaluation_data, file, indent=4)

    print(f"\nEvaluation visualization data saved to: {output_path}")
