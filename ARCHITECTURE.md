# Architecture EduPath-MS

## Vue d'ensemble

EduPath-MS est une plateforme de Learning Analytics basée sur une architecture microservices. Chaque service a une responsabilité spécifique et communique avec les autres via des APIs REST.

## Diagramme de flux

```
┌─────────────┐
│   Moodle    │
│   Canvas    │
└──────┬──────┘
       │
       ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│LMSConnector │────▶│  PrepaData  │────▶│StudentProfiler│
│  (Node.js)  │     │  (Python)   │     │   (Python)   │
└─────────────┘     └─────────────┘     └──────┬──────┘
                                                 │
                                                 ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│TeacherConsole│◀───│ PathPredictor│◀───│  RecoBuilder │
│  (React)    │     │  (Python)   │     │   (Python)   │
└─────────────┘     └─────────────┘     └─────────────┘
                                                 │
                                                 ▼
                                          ┌─────────────┐
                                          │StudentCoach │
                                          │  (FastAPI)   │
                                          └─────────────┘
                                                 │
                                                 ▼
                                          ┌─────────────┐
                                          │   Flutter   │
                                          │   (Mobile)  │
                                          └─────────────┘
```

## Services détaillés

### 1. LMSConnector
**Port**: 3001  
**Base de données**: `edupath_lms`

**Responsabilités**:
- Synchronisation OAuth2 avec Moodle/Canvas
- Extraction des données brutes (notes, connexions, participations)
- Normalisation dans un format commun
- Stockage dans PostgreSQL

**Tables principales**:
- `sync_logs`: Historique des synchronisations
- `raw_student_data`: Données brutes des étudiants
- `raw_grades`: Notes brutes
- `raw_connections`: Logs de connexion

### 2. PrepaData
**Port**: 3002  
**Base de données**: `edupath_prepa`

**Responsabilités**:
- Nettoyage des données (pandas)
- Normalisation temporelle
- Calcul d'indicateurs agrégés
- Orchestration avec Airflow

**Tables principales**:
- `student_indicators`: Indicateurs agrégés par étudiant
- `session_data`: Données de session
- `processing_logs`: Logs de traitement

**Indicateurs calculés**:
- Taux d'engagement
- Taux de réussite
- Fréquence d'accès
- Temps moyen passé

### 3. StudentProfiler
**Port**: 3003  
**Base de données**: `edupath_profiler`

**Responsabilités**:
- Clustering des étudiants (KMeans)
- Réduction de dimensionnalité (PCA)
- Attribution de profils
- Statistiques par profil

**Tables principales**:
- `student_profiles`: Profils attribués
- `profile_statistics`: Stats par profil
- `clustering_history`: Historique des clusterings

**Profils détectés**:
- Assidu
- En difficulté
- Procrastinateur
- Irrégulier

### 4. PathPredictor
**Port**: 3004  
**Base de données**: `edupath_predictor`

**Responsabilités**:
- Prédiction de réussite (XGBoost)
- Génération d'alertes préventives
- Tracking des modèles (MLflow)
- Historique des prédictions

**Tables principales**:
- `predictions`: Prédictions par étudiant
- `alerts`: Alertes générées
- `model_history`: Historique des modèles

**Features utilisées**:
- Engagement rate
- Success rate
- Access frequency
- Average grade
- Attendance rate
- Connections per week

### 5. RecoBuilder
**Port**: 3005  
**Base de données**: `edupath_reco`  
**Stockage**: MinIO

**Responsabilités**:
- Génération d'embeddings (BERT)
- Recherche vectorielle (Faiss)
- Recommandations personnalisées
- Gestion des ressources multimédias

**Tables principales**:
- `educational_resources`: Ressources pédagogiques
- `recommendations`: Recommandations générées
- `resource_embeddings`: Embeddings des ressources

**Types de recommandations**:
- Tutorat
- Ressources pédagogiques
- Exercices
- Vidéos

### 6. TeacherConsole
**Front-end React** (déjà développé)

**Responsabilités**:
- Visualisation des données
- Tableau de bord enseignant
- Suivi individuel des étudiants
- Alertes et recommandations

**Technologies**:
- React + TypeScript
- Chart.js pour les graphiques
- Tailwind CSS pour le styling

### 7. StudentCoach
**Port**: 3006  
**Base de données**: `edupath_coach`

**Responsabilités**:
- API backend pour l'app mobile
- Dashboard étudiant
- Messages motivants
- Accès aux recommandations

**Tables principales**:
- `student_feedback`: Feedback des étudiants
- `motivational_messages`: Messages personnalisés
- `student_preferences`: Préférences étudiant

## Infrastructure

### Base de données
- **PostgreSQL**: Base de données principale
- Chaque service peut avoir sa propre base ou partager une base avec des schémas séparés

### Stockage d'objets
- **MinIO**: Pour les ressources multimédias (vidéos, documents)

### ML Tracking
- **MLflow**: Pour le suivi des modèles ML (XGBoost)

### Communication inter-services
- **REST APIs**: Communication synchrone
- **HTTP**: Protocole de communication
- **JSON**: Format d'échange

## Sécurité

- Variables d'environnement pour les secrets
- OAuth2 pour l'authentification LMS
- Rate limiting sur les APIs
- CORS configuré
- Validation des données (Pydantic)

## Scalabilité

- Chaque service peut être scalé indépendamment
- Utilisation de Docker pour la containerisation
- Possibilité d'ajouter un load balancer
- Base de données partagée ou séparée selon les besoins

## Monitoring

- Logs centralisés (à implémenter)
- Health checks sur chaque service
- Métriques de performance (à implémenter)

## Déploiement

- Docker Compose pour le développement
- Kubernetes pour la production (à configurer)
- CI/CD (à configurer)

