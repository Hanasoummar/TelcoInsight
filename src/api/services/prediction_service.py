
from src.serving.inference import predict


class PredictionService:

    def predict_customer(self, customer_data: dict) -> dict:
        result = predict(customer_data)
        return result
