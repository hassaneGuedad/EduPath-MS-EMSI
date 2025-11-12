# PathPredictor Microservice

## Description
Microservice qui prédit les probabilités de réussite/échec d'un étudiant sur un module à venir en utilisant XGBoost. Génère des alertes préventives.

## Technologies
- **Langage**: Python 3.11+
- **Framework**: FastAPI
- **ML**: XGBoost
- **Tracking**: MLflow
- **Base de données**: PostgreSQL

## Installation

```bash
cd services/path-predictor
pip install -r requirements.txt
```

## Configuration

Créez un fichier `.env` avec :
```
PORT=3004
DB_HOST=localhost
DB_PORT=5432
DB_NAME=edupath_predictor
DB_USER=postgres
DB_PASSWORD=postgres
MLFLOW_TRACKING_URI=http://localhost:5000
MODEL_PATH=./models/xgboost_model.json
```

## Démarrage

```bash
uvicorn main:app --reload --port 3004
```

## API Endpoints

### POST /api/predictor/predict/{student_id}
Prédit la probabilité de réussite d'un étudiant.

**Query params:**
- `module_id` (optionnel): ID du module à prédire

### GET /api/predictor/alerts/at-risk
Obtient la liste des étudiants à risque.

**Query params:**
- `threshold` (default: 0.3): Seuil de probabilité

### POST /api/predictor/model/train
Entraîne le modèle XGBoost avec les données historiques.

