"""
Service pour le profilage des étudiants avec ML
"""
import pandas as pd
import numpy as np
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import text
from typing import Dict, List

class ProfilerService:
    def __init__(self, db: AsyncSession):
        self.db = db
        self.profile_names = {
            0: 'assidu',
            1: 'en_difficulte',
            2: 'procrastinateur',
            3: 'irregulier'
        }

    async def analyze_all_students(self) -> Dict:
        """
        Analyse tous les étudiants et génère les profils
        Utilise KMeans clustering avec PCA pour la réduction de dimensionnalité
        """
        # Récupérer les données depuis PrepaData
        query = text("""
            SELECT 
                student_id,
                engagement_rate,
                success_rate,
                access_frequency,
                average_grade,
                attendance_rate,
                connections_per_week
            FROM student_indicators
        """)
        
        result = await self.db.execute(query)
        rows = result.fetchall()
        
        if not rows:
            return {"count": 0, "profiles": []}
        
        # Convertir en DataFrame
        df = pd.DataFrame([dict(row) for row in rows])
        
        # Préparer les features
        features = [
            'engagement_rate',
            'success_rate',
            'access_frequency',
            'average_grade',
            'attendance_rate',
            'connections_per_week'
        ]
        
        X = df[features].fillna(0).values
        
        # Normalisation
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)
        
        # Réduction de dimensionnalité avec PCA
        pca = PCA(n_components=3)
        X_pca = pca.fit_transform(X_scaled)
        
        # Clustering avec KMeans (4 clusters pour 4 profils)
        kmeans = KMeans(n_clusters=4, random_state=42, n_init=10)
        clusters = kmeans.fit_predict(X_pca)
        
        # Assigner les profils
        df['profile'] = clusters
        df['profile_name'] = df['profile'].map(self.profile_names)
        
        # Stocker les profils dans la base
        profiles = []
        for _, row in df.iterrows():
            profile_data = {
                'student_id': row['student_id'],
                'profile': row['profile_name'],
                'cluster': int(row['profile'])
            }
            await self._store_profile(profile_data)
            profiles.append(profile_data)
        
        return {
            "count": len(profiles),
            "profiles": profiles
        }

    async def get_student_profile(self, student_id: str) -> Dict:
        """Obtient le profil d'un étudiant"""
        query = text("""
            SELECT * FROM student_profiles 
            WHERE student_id = :student_id
        """)
        result = await self.db.execute(query, {"student_id": student_id})
        row = result.fetchone()
        
        if row:
            return dict(row)
        return None

    async def get_profiles_statistics(self) -> Dict:
        """Obtient les statistiques par profil"""
        query = text("""
            SELECT 
                profile,
                COUNT(*) as count,
                AVG(average_grade) as avg_grade,
                AVG(engagement_rate) as avg_engagement
            FROM student_profiles sp
            JOIN student_indicators si ON sp.student_id = si.student_id
            GROUP BY profile
        """)
        result = await self.db.execute(query)
        rows = result.fetchall()
        
        return {
            "profiles": [dict(row) for row in rows]
        }

    async def _store_profile(self, profile_data: Dict):
        """Stocke le profil dans la base de données"""
        query = text("""
            INSERT INTO student_profiles (student_id, profile, cluster, updated_at)
            VALUES (:student_id, :profile, :cluster, NOW())
            ON CONFLICT (student_id) 
            DO UPDATE SET 
                profile = EXCLUDED.profile,
                cluster = EXCLUDED.cluster,
                updated_at = NOW()
        """)
        await self.db.execute(query, profile_data)
        await self.db.commit()

