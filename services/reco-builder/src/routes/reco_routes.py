"""
Routes pour les recommandations
"""
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from src.database import get_db
from src.services.reco_service import RecommendationService

router = APIRouter()

@router.get("/student/{student_id}")
async def get_student_recommendations(
    student_id: str,
    limit: int = 10,
    db: AsyncSession = Depends(get_db)
):
    """
    Génère des recommandations personnalisées pour un étudiant
    Utilise BERT pour la similarité sémantique et Faiss pour la recherche
    """
    try:
        reco_service = RecommendationService(db)
        recommendations = await reco_service.generate_recommendations(student_id, limit)
        return {
            "student_id": student_id,
            "recommendations": recommendations
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/resources")
async def add_resource(
    resource_data: dict,
    db: AsyncSession = Depends(get_db)
):
    """
    Ajoute une nouvelle ressource pédagogique
    """
    try:
        reco_service = RecommendationService(db)
        resource = await reco_service.add_resource(resource_data)
        return resource
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/resources")
async def search_resources(
    query: str,
    limit: int = 20,
    db: AsyncSession = Depends(get_db)
):
    """
    Recherche des ressources par similarité sémantique
    """
    try:
        reco_service = RecommendationService(db)
        resources = await reco_service.search_resources(query, limit)
        return {"resources": resources}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

