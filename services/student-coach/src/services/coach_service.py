"""
Service pour le coaching étudiant
"""
import httpx
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import text
from typing import Dict, List
from datetime import datetime

class CoachService:
    def __init__(self, db: AsyncSession):
        self.db = db
        # URLs des autres microservices
        self.reco_builder_url = "http://localhost:3005"
        self.path_predictor_url = "http://localhost:3004"
        self.student_profiler_url = "http://localhost:3003"

    async def get_student_dashboard(self, student_id: str) -> Dict:
        """Obtient le tableau de bord complet de l'étudiant"""
        # Récupérer les données de base
        query = text("""
            SELECT 
                s.id,
                s.name,
                s.email,
                sp.profile,
                si.average_grade,
                si.engagement_rate,
                si.attendance_rate
            FROM students s
            LEFT JOIN student_profiles sp ON s.id = sp.student_id
            LEFT JOIN student_indicators si ON s.id = si.student_id
            WHERE s.id = :student_id
        """)
        result = await self.db.execute(query, {"student_id": student_id})
        row = result.fetchone()
        
        if not row:
            raise ValueError(f"Student {student_id} not found")
        
        student_data = dict(row)
        
        # Récupérer les recommandations depuis RecoBuilder
        recommendations = await self.get_recommendations(student_id)
        
        # Récupérer les prédictions depuis PathPredictor
        prediction = await self._get_prediction(student_id)
        
        return {
            "student": student_data,
            "recommendations": recommendations[:5],  # Top 5
            "prediction": prediction,
            "last_updated": datetime.now().isoformat()
        }

    async def get_recommendations(self, student_id: str) -> List[Dict]:
        """Récupère les recommandations depuis RecoBuilder"""
        try:
            async with httpx.AsyncClient() as client:
                response = await client.get(
                    f"{self.reco_builder_url}/api/recommendations/student/{student_id}",
                    params={"limit": 10}
                )
                if response.status_code == 200:
                    data = response.json()
                    return data.get("recommendations", [])
        except Exception as e:
            print(f"Error fetching recommendations: {e}")
        
        return []

    async def get_progress(self, student_id: str) -> Dict:
        """Obtient la progression de l'étudiant"""
        query = text("""
            SELECT 
                DATE_TRUNC('week', date) as week,
                AVG(grade) as avg_grade,
                COUNT(*) as activities_count
            FROM student_activities
            WHERE student_id = :student_id
            GROUP BY DATE_TRUNC('week', date)
            ORDER BY week DESC
            LIMIT 12
        """)
        result = await self.db.execute(query, {"student_id": student_id})
        rows = result.fetchall()
        
        return {
            "weekly_progress": [dict(row) for row in rows],
            "current_week": datetime.now().isocalendar()[1]
        }

    async def submit_feedback(self, student_id: str, feedback_data: Dict) -> Dict:
        """Soumet un feedback de l'étudiant"""
        query = text("""
            INSERT INTO student_feedback 
            (student_id, feedback_type, content, rating, created_at)
            VALUES (:student_id, :feedback_type, :content, :rating, NOW())
            RETURNING id
        """)
        result = await self.db.execute(query, {
            "student_id": student_id,
            "feedback_type": feedback_data.get("type", "general"),
            "content": feedback_data.get("content", ""),
            "rating": feedback_data.get("rating", 0)
        })
        feedback_id = result.fetchone()[0]
        await self.db.commit()
        
        return {
            "id": feedback_id,
            "status": "success",
            "message": "Feedback enregistré avec succès"
        }

    async def get_motivational_messages(self, student_id: str) -> List[Dict]:
        """Génère des messages motivants basés sur le profil"""
        # Récupérer le profil
        query = text("""
            SELECT profile FROM student_profiles 
            WHERE student_id = :student_id
        """)
        result = await self.db.execute(query, {"student_id": student_id})
        row = result.fetchone()
        
        profile = row[0] if row else "irregulier"
        
        messages = {
            "assidu": [
                {"type": "encouragement", "message": "Excellent travail ! Continuez sur cette lancée."},
                {"type": "challenge", "message": "Vous pouvez explorer des sujets plus avancés."}
            ],
            "en_difficulte": [
                {"type": "support", "message": "Nous sommes là pour vous aider. N'hésitez pas à demander de l'aide."},
                {"type": "motivation", "message": "Chaque petit progrès compte. Continuez !"}
            ],
            "procrastinateur": [
                {"type": "reminder", "message": "Planifiez vos tâches pour mieux gérer votre temps."},
                {"type": "tip", "message": "Essayez la technique Pomodoro pour rester concentré."}
            ],
            "irregulier": [
                {"type": "consistency", "message": "La régularité est la clé du succès."},
                {"type": "motivation", "message": "Vous avez le potentiel, il faut juste le maintenir constant."}
            ]
        }
        
        return messages.get(profile, messages["irregulier"])

    async def _get_prediction(self, student_id: str) -> Dict:
        """Récupère la prédiction depuis PathPredictor"""
        try:
            async with httpx.AsyncClient() as client:
                response = await client.post(
                    f"{self.path_predictor_url}/api/predictor/predict/{student_id}"
                )
                if response.status_code == 200:
                    return response.json()
        except Exception as e:
            print(f"Error fetching prediction: {e}")
        
        return {
            "success_probability": 0.5,
            "risk_level": "medium"
        }

