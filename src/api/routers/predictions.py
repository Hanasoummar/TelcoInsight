
from fastapi import APIRouter, Depends,HTTPException

from src.api.schemas.customer import CustomerData
from src.api.schemas.prediction import PredictionResponse
from src.api.dependencies import get_prediction_service
from src.api.services.prediction_service import PredictionService


router = APIRouter(
    prefix="/predictions",
    tags=["Predictions"]
)


@router.post("/predict", response_model=PredictionResponse)
def customer_predict(
    request: CustomerData,
    service: PredictionService = Depends(get_prediction_service)
):
    try:
        return service.predict_customer(request.model_dump())

    except ValueError as error:
        raise HTTPException(
            status_code=422,
            detail=str(error)
        )

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="An unexpected error occurred during prediction."
        )