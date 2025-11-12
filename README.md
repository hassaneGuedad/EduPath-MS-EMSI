<<<<<<< HEAD
# EduPath-MS — Learning Analytics & Recommandations

Plateforme en microservices pour analyser les trajectoires d'apprentissage et proposer automatiquement des recommandations pédagogiques personnalisées.

## 🎯 Objectif

Développer une plateforme intelligente qui aide les enseignants à identifier les profils à risque et suggère des ressources ou activités adaptées à chaque étudiant, en exploitant les données issues des LMS (Learning Management Systems).

## 🏗️ Architecture

Le projet est organisé en 7 microservices :

### 1. **LMSConnector** (Port 3001)
- **Rôle**: Synchroniser les données depuis Moodle, Canvas, etc.
- **Technologies**: Node.js + Express + OAuth2 + PostgreSQL
- **Endpoints**: `/api/lms/sync/moodle`, `/api/lms/sync/canvas`

### 2. **PrepaData** (Port 3002)
- **Rôle**: Nettoyage, normalisation et agrégation des données temporelles
- **Technologies**: Python + FastAPI + pandas + Airflow + PostgreSQL
- **Endpoints**: `/api/data/process`, `/api/data/indicators/{student_id}`

### 3. **StudentProfiler** (Port 3003)
- **Rôle**: Détection des typologies d'étudiants (procrastinateur, assidu, en difficulté, irrégulier)
- **Technologies**: Python + FastAPI + scikit-learn (KMeans, PCA) + PostgreSQL
- **Endpoints**: `/api/profiler/profile/analyze`, `/api/profiler/profile/{student_id}`

### 4. **PathPredictor** (Port 3004)
- **Rôle**: Prédiction des probabilités de réussite/échec
- **Technologies**: Python + FastAPI + XGBoost + MLflow + PostgreSQL
- **Endpoints**: `/api/predictor/predict/{student_id}`, `/api/predictor/alerts/at-risk`

### 5. **RecoBuilder** (Port 3005)
- **Rôle**: Génération de recommandations ciblées (ressources, vidéos, exercices, tutorat)
- **Technologies**: Python + FastAPI + Transformers (BERT) + Faiss + PostgreSQL + MinIO
- **Endpoints**: `/api/recommendations/student/{student_id}`, `/api/recommendations/resources`

### 6. **TeacherConsole** (Front-end React)
- **Rôle**: Interface pour les enseignants (tableau de bord, alertes, suivi individuel)
- **Technologies**: React + TypeScript + Chart.js + Tailwind CSS
- **Localisation**: `/src` (déjà développé)

### 7. **StudentCoach** (Port 3006)
- **Rôle**: API backend pour l'application mobile étudiante
- **Technologies**: Python + FastAPI + PostgreSQL
- **Client mobile**: Flutter (à développer)
- **Endpoints**: `/api/coach/student/{student_id}/dashboard`, `/api/coach/student/{student_id}/recommendations`

## 🚀 Démarrage rapide

### Prérequis
- Docker et Docker Compose
- Node.js 18+ (pour le développement local)
- Python 3.11+ (pour le développement local)

### Avec Docker Compose (Recommandé)

```bash
# Démarrer tous les services
docker-compose up -d

# Vérifier les services
docker-compose ps

# Voir les logs
docker-compose logs -f [service-name]

# Arrêter les services
docker-compose down
```

### Développement local

#### Front-end (TeacherConsole)
```bash
npm install
npm run dev
```

#### Microservices backend

Chaque microservice peut être démarré individuellement :

```bash
# LMSConnector
cd services/lms-connector
npm install
npm run dev

# PrepaData
cd services/prepa-data
pip install -r requirements.txt
uvicorn main:app --reload --port 3002

# StudentProfiler
cd services/student-profiler
pip install -r requirements.txt
uvicorn main:app --reload --port 3003

# PathPredictor
cd services/path-predictor
pip install -r requirements.txt
uvicorn main:app --reload --port 3004

# RecoBuilder
cd services/reco-builder
pip install -r requirements.txt
uvicorn main:app --reload --port 3005

# StudentCoach
cd services/student-coach
pip install -r requirements.txt
uvicorn main:app --reload --port 3006
```

## 📊 Services externes

- **PostgreSQL**: Base de données principale (port 5432)
- **MinIO**: Stockage d'objets pour ressources multimédias (ports 9000, 9001)
- **MLflow**: Tracking des modèles ML (port 5000)

## 🔗 Flux de données

1. **LMSConnector** → Synchronise les données depuis Moodle/Canvas
2. **PrepaData** → Nettoie et normalise les données
3. **StudentProfiler** → Génère les profils d'étudiants (KMeans)
4. **PathPredictor** → Prédit les risques d'échec (XGBoost)
5. **RecoBuilder** → Génère les recommandations (BERT + Faiss)
6. **TeacherConsole** → Affiche les données aux enseignants
7. **StudentCoach** → Fournit l'API pour l'app mobile étudiante

## 📁 Structure du projet

```
project/
├── src/                          # Front-end React (TeacherConsole)
├── services/
│   ├── lms-connector/           # Microservice 1
│   ├── prepa-data/              # Microservice 2
│   ├── student-profiler/        # Microservice 3
│   ├── path-predictor/          # Microservice 4
│   ├── reco-builder/            # Microservice 5
│   └── student-coach/           # Microservice 6 (Backend API)
├── docker-compose.yml            # Orchestration des services
└── README.md
```

## 🧪 Tests

Chaque microservice devrait avoir ses propres tests. Pour l'instant, la structure de base est en place.

## 📝 Documentation

Chaque microservice contient son propre README avec :
- Description détaillée
- Instructions d'installation
- Configuration
- Endpoints API

## 🔐 Sécurité

- Les services utilisent des variables d'environnement pour les secrets
- OAuth2 pour l'authentification LMS
- Rate limiting sur les APIs
- CORS configuré pour le développement

## 🚧 Prochaines étapes

1. Implémenter la logique complète de synchronisation LMS
2. Créer les schémas de base de données
3. Développer l'application Flutter pour StudentCoach
4. Ajouter les tests unitaires et d'intégration
5. Configurer CI/CD
6. Déployer en production

## 👥 Équipe

Projet développé par une équipe de 3 personnes.

## 📄 Licence

MIT

=======
# EduPath-MS-EMSI
>>>>>>> 46b8c1fd1278039a19e8235fd1390251d0d8a30c
