# Base de données - Scripts de migration

Ce dossier contient les scripts SQL pour créer et initialiser toutes les bases de données nécessaires aux microservices.

## Structure

```
database/
├── migrations/
│   ├── 01_create_databases.sql      # Création des bases de données
│   ├── 02_lms_connector_schema.sql   # Schéma LMSConnector
│   ├── 03_prepa_data_schema.sql     # Schéma PrepaData
│   ├── 04_student_profiler_schema.sql # Schéma StudentProfiler
│   ├── 05_path_predictor_schema.sql # Schéma PathPredictor
│   ├── 06_reco_builder_schema.sql   # Schéma RecoBuilder
│   └── 07_student_coach_schema.sql  # Schéma StudentCoach
└── README.md
```

## Installation

### Option 1: Avec Docker Compose

Les bases de données sont créées automatiquement si vous utilisez Docker Compose. Cependant, vous devez exécuter les scripts de schéma manuellement :

```bash
# Se connecter au conteneur PostgreSQL
docker exec -it edupath-postgres psql -U postgres

# Ou exécuter les scripts depuis l'extérieur
docker exec -i edupath-postgres psql -U postgres < database/migrations/01_create_databases.sql
docker exec -i edupath-postgres psql -U postgres -d edupath_lms < database/migrations/02_lms_connector_schema.sql
# ... etc pour chaque service
```

### Option 2: Localement

```bash
# Créer les bases de données
psql -U postgres -f database/migrations/01_create_databases.sql

# Créer les schémas pour chaque service
psql -U postgres -d edupath_lms -f database/migrations/02_lms_connector_schema.sql
psql -U postgres -d edupath_prepa -f database/migrations/03_prepa_data_schema.sql
psql -U postgres -d edupath_profiler -f database/migrations/04_student_profiler_schema.sql
psql -U postgres -d edupath_predictor -f database/migrations/05_path_predictor_schema.sql
psql -U postgres -d edupath_reco -f database/migrations/06_reco_builder_schema.sql
psql -U postgres -d edupath_coach -f database/migrations/07_student_coach_schema.sql
```

## Scripts de migration automatiques

Pour l'instant, les migrations sont manuelles. À l'avenir, vous devriez utiliser :

- **Python**: Alembic pour les services Python
- **Node.js**: Knex.js ou Sequelize pour LMSConnector

## Ordre d'exécution

1. `01_create_databases.sql` - Créer toutes les bases
2. `02_lms_connector_schema.sql` - Schéma LMSConnector
3. `03_prepa_data_schema.sql` - Schéma PrepaData
4. `04_student_profiler_schema.sql` - Schéma StudentProfiler
5. `05_path_predictor_schema.sql` - Schéma PathPredictor
6. `06_reco_builder_schema.sql` - Schéma RecoBuilder
7. `07_student_coach_schema.sql` - Schéma StudentCoach

## Notes

- Tous les IDs étudiants sont stockés comme VARCHAR(100) pour flexibilité
- Les timestamps utilisent TIMESTAMP (sans timezone) pour simplifier
- Les JSONB sont utilisés pour la flexibilité des données
- Les index sont créés pour optimiser les requêtes fréquentes

## Prochaines étapes

- [ ] Créer des scripts de seed pour les données de test
- [ ] Ajouter des contraintes de clés étrangères entre services
- [ ] Créer des vues pour les requêtes inter-services
- [ ] Ajouter des triggers pour la synchronisation automatique
- [ ] Implémenter Alembic/Knex pour les migrations automatiques

