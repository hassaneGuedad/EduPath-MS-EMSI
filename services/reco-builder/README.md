# RecoBuilder Microservice

## Description
Microservice qui génère des recommandations ciblées (ressources, vidéos, exercices, tutorat) en utilisant BERT pour la similarité sémantique et Faiss pour la recherche vectorielle.

## Technologies
- **Langage**: Python 3.11+
- **Framework**: FastAPI
- **NLP**: Transformers (BERT), sentence-transformers
- **Recherche vectorielle**: Faiss
- **Stockage**: PostgreSQL + MinIO (contenus multimédias)
- **Base de données**: PostgreSQL

## Installation

```bash
cd services/reco-builder
pip install -r requirements.txt
```

## Configuration

Créez un fichier `.env` avec :
```
PORT=3005
DB_HOST=localhost
DB_PORT=5432
DB_NAME=edupath_reco
DB_USER=postgres
DB_PASSWORD=postgres
MINIO_ENDPOINT=localhost:9000
MINIO_ACCESS_KEY=minioadmin
MINIO_SECRET_KEY=minioadmin
MINIO_BUCKET=educational-resources
FAISS_INDEX_PATH=./data/faiss_index.bin
FAISS_IDS_PATH=./data/resource_ids.npy
```

## Démarrage

```bash
uvicorn main:app --reload --port 3005
```

## API Endpoints

### GET /api/recommendations/student/{student_id}
Génère des recommandations personnalisées pour un étudiant.

**Query params:**
- `limit` (default: 10): Nombre de recommandations

### POST /api/recommendations/resources
Ajoute une nouvelle ressource pédagogique.

### GET /api/recommendations/resources
Recherche des ressources par similarité sémantique.

**Query params:**
- `query`: Texte de recherche
- `limit` (default: 20): Nombre de résultats

