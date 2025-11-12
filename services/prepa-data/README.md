# PrepaData Microservice

## Description
Microservice pour le nettoyage, la normalisation et l'agrégation des données temporelles. Il regroupe les informations sur les sessions, calcule des indicateurs (taux d'engagement, de réussite, fréquence d'accès aux contenus).

## Technologies
- **Langage**: Python 3.11+
- **Framework**: FastAPI
- **Traitement de données**: pandas
- **Orchestration**: Apache Airflow
- **Base de données**: PostgreSQL

## Installation

```bash
cd services/prepa-data
pip install -r requirements.txt
```

## Configuration

Créez un fichier `.env` avec :
```
PORT=3002
DB_HOST=localhost
DB_PORT=5432
DB_NAME=edupath_prepa
DB_USER=postgres
DB_PASSWORD=postgres
```

## Démarrage

```bash
# Développement
uvicorn main:app --reload --port 3002

# Production
python main.py
```

## API Endpoints

### POST /api/data/process
Traite et normalise les données depuis LMSConnector.

**Body:**
```json
{
  "source": "lms_connector",
  "date_range": {
    "start": "2024-01-01",
    "end": "2024-12-31"
  }
}
```

### GET /api/data/sessions/{session_id}
Obtient le statut d'une session de traitement.

### GET /api/data/indicators/{student_id}
Obtient les indicateurs agrégés pour un étudiant.

