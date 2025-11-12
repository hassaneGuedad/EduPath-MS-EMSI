"""
Routes pour les prédictions de trajectoires
"""
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from src.database import get_db
from src.services.predictor_service import PredictorService

router = APIRouter()

@router.post("/predict/{student_id}")
async def predict_student_path(
    student_id: str,
    module_id: str = None,
    db: AsyncSession = Depends(get_db)
):
    """
    Prédit la probabilité de réussite/échec d'un étudiant
    """
    try:
        predictor = PredictorService(db)
        prediction = await predictor.predict_success_probability(student_id, module_id)
        return prediction
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/alerts/at-risk")
async def get_at_risk_students(
    threshold: float = 0.3,
    db: AsyncSession = Depends(get_db)
):
    """
    Obtient la liste des étudiants à risque
    """
    try:
        predictor = PredictorService(db)
        alerts = await predictor.get_at_risk_students(threshold)
        return {"alerts": alerts}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/model/train")
async def train_model(
    db: AsyncSession = Depends(get_db)
):
    """
    Entraîne le modèle XGBoost avec les données historiques
    """
    try:
        predictor = PredictorService(db)
        result = await predictor.train_model()
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

