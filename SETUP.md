# Guide de configuration et démarrage

## Installation initiale

### 1. Prérequis

Assurez-vous d'avoir installé :
- **Docker** et **Docker Compose** (version 3.8+)
- **Node.js** 18+ (pour le développement local du front-end)
- **Python** 3.11+ (pour le développement local des microservices)
- **Git**

### 2. Cloner le projet

```bash
git clone <repository-url>
cd project
```

### 3. Configuration avec Docker (Recommandé)

#### Démarrer tous les services

```bash
docker-compose up -d
```

Cela va démarrer :
- PostgreSQL (port 5432)
- MinIO (ports 9000, 9001)
- MLflow (port 5000)
- Tous les microservices (ports 3001-3006)

#### Vérifier que tout fonctionne

```bash
# Vérifier les services
docker-compose ps

# Vérifier les logs
docker-compose logs -f

# Tester les health checks
curl http://localhost:3001/health  # LMSConnector
curl http://localhost:3002/health  # PrepaData
curl http://localhost:3003/health  # StudentProfiler
curl http://localhost:3004/health  # PathPredictor
curl http://localhost:3005/health  # RecoBuilder
curl http://localhost:3006/health  # StudentCoach
```

#### Arrêter les services

```bash
docker-compose down
```

Pour supprimer aussi les volumes (⚠️ supprime les données) :
```bash
docker-compose down -v
```

### 4. Configuration pour le développement local

#### Front-end (TeacherConsole)

```bash
# Installer les dépendances
npm install

# Créer un fichier .env.local (optionnel)
echo "VITE_STUDENT_PROFILER_URL=http://localhost:3003" > .env.local

# Démarrer le serveur de développement
npm run dev
```

Le front-end sera accessible sur `http://localhost:5173` (ou le port configuré par Vite).

#### Microservices backend

Pour chaque microservice Python, créez un fichier `.env` dans le dossier du service :

**services/prepa-data/.env**
```
PORT=3002
DB_HOST=localhost
DB_PORT=5432
DB_NAME=edupath_prepa
DB_USER=postgres
DB_PASSWORD=postgres
```

**services/student-profiler/.env**
```
PORT=3003
DB_HOST=localhost
DB_PORT=5432
DB_NAME=edupath_profiler
DB_USER=postgres
DB_PASSWORD=postgres
```

**services/path-predictor/.env**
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

**services/reco-builder/.env**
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

**services/student-coach/.env**
```
PORT=3006
DB_HOST=localhost
DB_PORT=5432
DB_NAME=edupath_coach
DB_USER=postgres
DB_PASSWORD=postgres
```

Pour le microservice Node.js :

**services/lms-connector/.env**
```
PORT=3001
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=edupath_lms
DB_USER=postgres
DB_PASSWORD=postgres
LOG_LEVEL=info
```

## Initialisation de la base de données

### Créer les bases de données

Connectez-vous à PostgreSQL et créez les bases :

```sql
CREATE DATABASE edupath_lms;
CREATE DATABASE edupath_prepa;
CREATE DATABASE edupath_profiler;
CREATE DATABASE edupath_predictor;
CREATE DATABASE edupath_reco;
CREATE DATABASE edupath_coach;
CREATE DATABASE mlflow;
```

### Créer les tables

Chaque microservice devrait avoir ses propres scripts de migration. Pour l'instant, vous pouvez créer les tables de base manuellement ou utiliser un outil de migration comme Alembic (Python) ou Knex (Node.js).

## Accès aux services

### Interfaces web

- **Front-end TeacherConsole**: http://localhost:5173
- **MinIO Console**: http://localhost:9001 (minioadmin/minioadmin)
- **MLflow UI**: http://localhost:5000

### APIs

- **LMSConnector**: http://localhost:3001
- **PrepaData**: http://localhost:3002
- **StudentProfiler**: http://localhost:3003
- **PathPredictor**: http://localhost:3004
- **RecoBuilder**: http://localhost:3005
- **StudentCoach**: http://localhost:3006

## Tests

### Tester les APIs

```bash
# Health check
curl http://localhost:3001/health

# Exemple : Analyser les profils étudiants
curl -X POST http://localhost:3003/api/profiler/profile/analyze

# Exemple : Obtenir les recommandations pour un étudiant
curl http://localhost:3005/api/recommendations/student/STU001
```

## Dépannage

### Les services ne démarrent pas

1. Vérifiez que les ports ne sont pas déjà utilisés
2. Vérifiez les logs : `docker-compose logs [service-name]`
3. Vérifiez que PostgreSQL est accessible

### Erreurs de connexion à la base de données

1. Vérifiez que PostgreSQL est démarré
2. Vérifiez les variables d'environnement (DB_HOST, DB_PORT, etc.)
3. Vérifiez que les bases de données existent

### Erreurs Python

1. Vérifiez que Python 3.11+ est installé
2. Installez les dépendances : `pip install -r requirements.txt`
3. Vérifiez que les chemins des fichiers sont corrects

## Prochaines étapes

1. Créer les schémas de base de données complets
2. Implémenter la logique métier complète
3. Ajouter les tests unitaires et d'intégration
4. Configurer CI/CD
5. Développer l'application Flutter pour StudentCoach

