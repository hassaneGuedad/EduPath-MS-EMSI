"""
Service pour la prédiction avec XGBoost et MLflow
"""
import pandas as pd
import numpy as np
import xgboost as xgb
import mlflow
import mlflow.xgboost
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import text
from typing import Dict, List, Optional
import os
from datetime import datetime

class PredictorService:
    def __init__(self, db: AsyncSession):
        self.db = db
        self.model = None
        self.model_path = os.getenv("MODEL_PATH", "./models/xgboost_model.json")
        mlflow.set_tracking_uri(os.getenv("MLFLOW_TRACKING_URI", "http://localhost:5000"))

    async def predict_success_probability(self, student_id: str, module_id: Optional[str] = None) -> Dict:
        """
        Prédit la probabilité de réussite d'un étudiant
        """
        # Charger le modèle si pas déjà chargé
        if self.model is None:
            self.model = await self._load_model()
        
        # Récupérer les features de l'étudiant
        features = await self._get_student_features(student_id)
        
        if not features:
            raise ValueError(f"Student {student_id} not found")
        
        # Prédiction
        X = pd.DataFrame([features])
        probability = self.model.predict_proba(X)[0][1]  # Probabilité de réussite
        
        # Générer une alerte si nécessaire
        alert = None
        if probability < 0.3:
            alert = {
                "type": "high_risk",
                "message": f"Attention, risque élevé d'échec (probabilité: {probability:.2%})"
            }
        elif probability < 0.5:
            alert = {
                "type": "medium_risk",
                "message": f"Risque modéré d'échec (probabilité: {probability:.2%})"
            }
        
        return {
            "student_id": student_id,
            "module_id": module_id,
            "success_probability": float(probability),
            "risk_level": "high" if probability < 0.3 else "medium" if probability < 0.5 else "low",
            "alert": alert,
            "predicted_at": datetime.now().isoformat()
        }

    async def get_at_risk_students(self, threshold: float = 0.3) -> List[Dict]:
        """
        Obtient tous les étudiants à risque
        """
        if self.model is None:
            self.model = await self._load_model()
        
        # Récupérer tous les étudiants
        query = text("SELECT student_id FROM student_indicators")
        result = await self.db.execute(query)
        student_ids = [row[0] for row in result.fetchall()]
        
        alerts = []
        for student_id in student_ids:
            try:
                prediction = await self.predict_success_probability(student_id)
                if prediction["success_probability"] < threshold:
                    alerts.append(prediction)
            except Exception as e:
                continue
        
        return sorted(alerts, key=lambda x: x["success_probability"])

    async def train_model(self) -> Dict:
        """
        Entraîne le modèle XGBoost avec les données historiques
        """
        # Récupérer les données d'entraînement
        query = text("""
            SELECT 
                engagement_rate,
                success_rate,
                access_frequency,
                average_grade,
                attendance_rate,
                connections_per_week,
                CASE WHEN final_grade >= 10 THEN 1 ELSE 0 END as success
            FROM training_data
        """)
        
        result = await self.db.execute(query)
        rows = result.fetchall()
        
        if not rows:
            raise ValueError("No training data available")
        
        df = pd.DataFrame([dict(row) for row in rows])
        
        # Séparer features et target
        feature_cols = [
            'engagement_rate',
            'success_rate',
            'access_frequency',
            'average_grade',
            'attendance_rate',
            'connections_per_week'
        ]
        
        X = df[feature_cols].fillna(0)
        y = df['success']
        
        # Entraîner le modèle
        model = xgb.XGBClassifier(
            n_estimators=100,
            max_depth=5,
            learning_rate=0.1,
            random_state=42
        )
        
        model.fit(X, y)
        
        # Enregistrer avec MLflow
        with mlflow.start_run():
            mlflow.xgboost.log_model(model, "model")
            mlflow.log_params({
                "n_estimators": 100,
                "max_depth": 5,
                "learning_rate": 0.1
            })
            
            # Évaluer
            accuracy = model.score(X, y)
            mlflow.log_metric("accuracy", accuracy)
        
        # Sauvegarder le modèle localement
        model.save_model(self.model_path)
        self.model = model
        
        return {
            "status": "success",
            "accuracy": float(accuracy),
            "model_path": self.model_path
        }

    async def _load_model(self):
        """Charge le modèle depuis le fichier"""
        if os.path.exists(self.model_path):
            model = xgb.XGBClassifier()
            model.load_model(self.model_path)
            return model
        else:
            # Si pas de modèle, entraîner un nouveau
            await self.train_model()
            return self.model

    async def _get_student_features(self, student_id: str) -> Dict:
        """Récupère les features d'un étudiant"""
        query = text("""
            SELECT 
                engagement_rate,
                success_rate,
                access_frequency,
                average_grade,
                attendance_rate,
                connections_per_week
            FROM student_indicators
            WHERE student_id = :student_id
        """)
        result = await self.db.execute(query, {"student_id": student_id})
        row = result.fetchone()
        
        if row:
            return dict(row)
        return None

