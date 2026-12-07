
from pydantic import BaseModel, Field
from typing import Literal


class PredictionResponse(BaseModel):
    prediction: Literal[0, 1]
    result: str
    churn_probability: float = Field(ge=0, le=1)
    risk_level: Literal["High", "Low"]
    threshold: float = Field(ge=0, le=1)
