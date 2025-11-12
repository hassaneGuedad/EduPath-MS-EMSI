# StudentProfiler Microservice

## Description
Microservice qui regroupe les données par étudiant et détecte les typologies (procrastinateur, assidu, en difficulté, irrégulier) en utilisant l'apprentissage non supervisé.

## Technologies
- **Langage**: Python 3.11+
- **Framework**: FastAPI
- **ML**: scikit-learn (KMeans, PCA)
- **Base de données**: PostgreSQL

## Installation

```bash
cd services/student-profiler
pip install -r requirements.txt
```

## Configuration

Créez un fichier `.env` avec :
```
PORT=3003
DB_HOST=localhost
DB_PORT=5432
DB_NAME=edupath_profiler
DB_USER=postgres
DB_PASSWORD=postgres
```

## Démarrage

```bash
uvicorn main:app --reload --port 3003
```

## API Endpoints

### POST /api/profiler/profile/analyze
Analyse tous les étudiants et génère les profils avec KMeans + PCA.

### GET /api/profiler/profile/{student_id}
Obtient le profil d'un étudiant spécifique.

### GET /api/profiler/profiles/stats
Obtient les statistiques par profil.

