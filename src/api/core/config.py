
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    title: str = "Telco Customer Churn Prediction API"
    description: str = "API for predicting customer churn using machine learning"
    version: str = "1.0.0"


settings = Settings()
