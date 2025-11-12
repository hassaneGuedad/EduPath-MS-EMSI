"""
Routes pour le profilage des étudiants
"""
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from src.database import get_db
from src.services.profiler_service import ProfilerService

router = APIRouter()

@router.post("/profile/analyze")
async def analyze_students(
    db: AsyncSession = Depends(get_db)
):
    """
    Analyse tous les étudiants et génère les profils
    Utilise KMeans + PCA pour le clustering
    """
    try:
        profiler = ProfilerService(db)
        result = await profiler.analyze_all_students()
        return {
            "status": "success",
            "profiles_generated": result["count"],
            "profiles": result["profiles"]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/profile/{student_id}")
async def get_student_profile(
    student_id: str,
    db: AsyncSession = Depends(get_db)
):
    """
    Obtient le profil d'un étudiant spécifique
    """
    try:
        profiler = ProfilerService(db)
        profile = await profiler.get_student_profile(student_id)
        if not profile:
            raise HTTPException(status_code=404, detail="Student profile not found")
        return profile
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/profiles/stats")
async def get_profiles_statistics(
    db: AsyncSession = Depends(get_db)
):
    """
    Obtient les statistiques par profil
    """
    try:
        profiler = ProfilerService(db)
        stats = await profiler.get_profiles_statistics()
        return stats
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

