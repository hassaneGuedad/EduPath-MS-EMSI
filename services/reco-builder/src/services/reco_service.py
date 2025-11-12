"""
Service pour la génération de recommandations avec BERT et Faiss
"""
import numpy as np
import faiss
from sentence_transformers import SentenceTransformer
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import text
from typing import List, Dict
import os
from src.database import minio_client

class RecommendationService:
    def __init__(self, db: AsyncSession):
        self.db = db
        # Charger le modèle BERT pour les embeddings
        self.model = SentenceTransformer('paraphrase-multilingual-MiniLM-L12-v2')
        self.index = None
        self.resource_ids = []
        self._load_index()

    def _load_index(self):
        """Charge ou crée l'index Faiss"""
        index_path = os.getenv("FAISS_INDEX_PATH", "./data/faiss_index.bin")
        ids_path = os.getenv("FAISS_IDS_PATH", "./data/resource_ids.npy")
        
        if os.path.exists(index_path) and os.path.exists(ids_path):
            self.index = faiss.read_index(index_path)
            self.resource_ids = np.load(ids_path).tolist()
        else:
            # Créer un nouvel index (dimension 384 pour le modèle utilisé)
            dimension = 384
            self.index = faiss.IndexFlatL2(dimension)
            self.resource_ids = []

    def _save_index(self):
        """Sauvegarde l'index Faiss"""
        index_path = os.getenv("FAISS_INDEX_PATH", "./data/faiss_index.bin")
        ids_path = os.getenv("FAISS_IDS_PATH", "./data/resource_ids.npy")
        
        os.makedirs(os.path.dirname(index_path), exist_ok=True)
        faiss.write_index(self.index, index_path)
        np.save(ids_path, np.array(self.resource_ids))

    async def generate_recommendations(self, student_id: str, limit: int = 10) -> List[Dict]:
        """
        Génère des recommandations personnalisées pour un étudiant
        """
        # Récupérer le profil et les difficultés de l'étudiant
        student_data = await self._get_student_data(student_id)
        
        if not student_data:
            return []
        
        # Construire la requête de recherche basée sur les difficultés
        query_text = self._build_query_from_student_data(student_data)
        
        # Générer l'embedding de la requête
        query_embedding = self.model.encode([query_text])[0]
        
        # Rechercher dans l'index Faiss
        if self.index.ntotal == 0:
            # Si pas d'index, retourner des recommandations basiques
            return await self._get_basic_recommendations(student_data)
        
        k = min(limit, self.index.ntotal)
        distances, indices = self.index.search(
            query_embedding.reshape(1, -1), k
        )
        
        # Récupérer les ressources recommandées
        recommendations = []
        for idx, distance in zip(indices[0], distances[0]):
            if idx < len(self.resource_ids):
                resource_id = self.resource_ids[idx]
                resource = await self._get_resource(resource_id)
                if resource:
                    recommendations.append({
                        "resource_id": resource_id,
                        "title": resource.get("title", ""),
                        "type": resource.get("type", ""),
                        "description": resource.get("description", ""),
                        "similarity_score": float(1 / (1 + distance)),  # Convertir distance en score
                        "url": resource.get("url", "")
                    })
        
        return recommendations

    async def _get_student_data(self, student_id: str) -> Dict:
        """Récupère les données de l'étudiant depuis les autres services"""
        # TODO: Appeler les APIs des autres microservices
        # Pour l'instant, simulation
        query = text("""
            SELECT 
                sp.profile,
                si.average_grade,
                si.engagement_rate
            FROM student_profiles sp
            JOIN student_indicators si ON sp.student_id = si.student_id
            WHERE sp.student_id = :student_id
        """)
        result = await self.db.execute(query, {"student_id": student_id})
        row = result.fetchone()
        
        if row:
            return dict(row)
        return None

    def _build_query_from_student_data(self, student_data: Dict) -> str:
        """Construit une requête textuelle à partir des données étudiant"""
        profile = student_data.get("profile", "")
        grade = student_data.get("average_grade", 0)
        
        query_parts = []
        
        if profile == "en_difficulte":
            query_parts.append("ressources pédagogiques de base")
            query_parts.append("tutorat")
            query_parts.append("exercices progressifs")
        elif profile == "procrastinateur":
            query_parts.append("gestion du temps")
            query_parts.append("planification")
            query_parts.append("méthodologie")
        else:
            query_parts.append("ressources avancées")
            query_parts.append("approfondissement")
        
        if grade < 10:
            query_parts.append("soutien académique")
            query_parts.append("remise à niveau")
        
        return " ".join(query_parts)

    async def _get_basic_recommendations(self, student_data: Dict) -> List[Dict]:
        """Retourne des recommandations basiques si pas d'index"""
        query = text("""
            SELECT * FROM educational_resources
            WHERE profile_type = :profile
            LIMIT :limit
        """)
        result = await self.db.execute(query, {
            "profile": student_data.get("profile", ""),
            "limit": 10
        })
        rows = result.fetchall()
        
        return [dict(row) for row in rows]

    async def _get_resource(self, resource_id: str) -> Dict:
        """Récupère une ressource par son ID"""
        query = text("SELECT * FROM educational_resources WHERE id = :id")
        result = await self.db.execute(query, {"id": resource_id})
        row = result.fetchone()
        
        if row:
            return dict(row)
        return None

    async def add_resource(self, resource_data: Dict) -> Dict:
        """Ajoute une nouvelle ressource et met à jour l'index"""
        # Insérer dans PostgreSQL
        query = text("""
            INSERT INTO educational_resources 
            (title, description, type, url, profile_type, tags)
            VALUES (:title, :description, :type, :url, :profile_type, :tags)
            RETURNING id
        """)
        result = await self.db.execute(query, resource_data)
        resource_id = result.fetchone()[0]
        await self.db.commit()
        
        # Générer l'embedding et ajouter à l'index Faiss
        text_content = f"{resource_data.get('title', '')} {resource_data.get('description', '')}"
        embedding = self.model.encode([text_content])[0]
        
        self.index.add(embedding.reshape(1, -1))
        self.resource_ids.append(resource_id)
        self._save_index()
        
        return {"id": resource_id, **resource_data}

    async def search_resources(self, query: str, limit: int = 20) -> List[Dict]:
        """Recherche des ressources par similarité sémantique"""
        if self.index.ntotal == 0:
            return []
        
        query_embedding = self.model.encode([query])[0]
        k = min(limit, self.index.ntotal)
        distances, indices = self.index.search(
            query_embedding.reshape(1, -1), k
        )
        
        resources = []
        for idx, distance in zip(indices[0], distances[0]):
            if idx < len(self.resource_ids):
                resource_id = self.resource_ids[idx]
                resource = await self._get_resource(resource_id)
                if resource:
                    resource["similarity_score"] = float(1 / (1 + distance))
                    resources.append(resource)
        
        return resources

