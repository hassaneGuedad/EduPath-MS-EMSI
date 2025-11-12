"""
Routes pour l'application mobile étudiante
"""
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from src.database import get_db
from src.services.coach_service import CoachService

router = APIRouter()

@router.get("/student/{student_id}/dashboard")
async def get_student_dashboard(
    student_id: str,
    db: AsyncSession = Depends(get_db)
):
    """
    Obtient le tableau de bord de l'étudiant
    """
    try:
        coach_service = CoachService(db)
        dashboard = await coach_service.get_student_dashboard(student_id)
        return dashboard
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/student/{student_id}/recommendations")
async def get_student_recommendations(
    student_id: str,
    db: AsyncSession = Depends(get_db)
):
    """
    Obtient les recommandations pour l'étudiant
    """
    try:
        coach_service = CoachService(db)
        recommendations = await coach_service.get_recommendations(student_id)
        return {"recommendations": recommendations}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/student/{student_id}/progress")
async def get_student_progress(
    student_id: str,
    db: AsyncSession = Depends(get_db)
):
    """
    Obtient la progression de l'étudiant
    """
    try:
        coach_service = CoachService(db)
        progress = await coach_service.get_progress(student_id)
        return progress
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/student/{student_id}/feedback")
async def submit_feedback(
    student_id: str,
    feedback_data: dict,
    db: AsyncSession = Depends(get_db)
):
    """
    Soumet un feedback de l'étudiant
    """
    try:
        coach_service = CoachService(db)
        result = await coach_service.submit_feedback(student_id, feedback_data)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/student/{student_id}/messages")
async def get_motivational_messages(
    student_id: str,
    db: AsyncSession = Depends(get_db)
):
    """
    Obtient les messages motivants pour l'étudiant
    """
    try:
        coach_service = CoachService(db)
        messages = await coach_service.get_motivational_messages(student_id)
        return {"messages": messages}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

