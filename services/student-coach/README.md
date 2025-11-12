# StudentCoach Microservice

## Description
API backend pour l'application mobile étudiante (Flutter). Permet aux étudiants de consulter leur progression, recevoir des messages motivants, des conseils personnalisés, et accéder aux ressources recommandées.

## Technologies
- **Langage**: Python 3.11+
- **Framework**: FastAPI
- **Base de données**: PostgreSQL
- **Client mobile**: Flutter (à développer séparément)

## Installation

```bash
cd services/student-coach
pip install -r requirements.txt
```

## Configuration

Créez un fichier `.env` avec :
```
PORT=3006
DB_HOST=localhost
DB_PORT=5432
DB_NAME=edupath_coach
DB_USER=postgres
DB_PASSWORD=postgres
```

## Démarrage

```bash
uvicorn main:app --reload --port 3006
```

## API Endpoints

### GET /api/coach/student/{student_id}/dashboard
Obtient le tableau de bord complet de l'étudiant.

### GET /api/coach/student/{student_id}/recommendations
Obtient les recommandations pour l'étudiant.

### GET /api/coach/student/{student_id}/progress
Obtient la progression hebdomadaire de l'étudiant.

### POST /api/coach/student/{student_id}/feedback
Soumet un feedback de l'étudiant.

### GET /api/coach/student/{student_id}/messages
Obtient les messages motivants personnalisés.

## Application Flutter

L'application Flutter mobile doit être développée séparément et consommer cette API.

