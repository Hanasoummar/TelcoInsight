
from sklearn.model_selection import (
    RandomizedSearchCV,
    StratifiedKFold
)
from xgboost import XGBClassifier


def tune_model(X_train, y_train, n_iter=10):

    # 1. Define cross-validation strategy
    cv = StratifiedKFold(
        n_splits=5,
        shuffle=True,
        random_state=21
    )

    # 2. Define hyperparameter search space
    param_distributions = {
        "n_estimators": [200, 300, 400, 500, 600],
        "max_depth": [2, 3, 4, 5],
        "learning_rate": [0.01, 0.03, 0.05, 0.1],
        "subsample": [0.6, 0.7, 0.8, 0.9, 1.0],
        "colsample_bytree": [0.6, 0.7, 0.8, 0.9, 1.0],
        "min_child_weight": [1, 2, 3, 4, 5],
        "scale_pos_weight": [1.0, 1.5, 2.0, 2.7, 3.0]
    }

    # 3. Initialize XGBoost
    model = XGBClassifier(
        random_state=21,
        n_jobs=1,
        eval_metric="logloss"
    )

    # 4. Configure RandomizedSearchCV
    random_search = RandomizedSearchCV(
        estimator=model,
        param_distributions=param_distributions,
        n_iter=n_iter,
        scoring={
            "recall": "recall",
            "precision": "precision",
            "f1": "f1",
            "roc_auc": "roc_auc"
        },
        refit="recall",
        cv=cv,
        random_state=21,
        n_jobs=1,
        verbose=1
    )

    # 5. Execute hyperparameter search
    random_search.fit(X_train, y_train)

    # 6. Retrieve best results
    best_params = random_search.best_params_
    best_recall = random_search.best_score_

    print("Best Parameters:")
    print(best_params)

    print(f"\nBest Cross-Validation Recall: {best_recall:.4f}")

    return best_params, random_search
