-- Script pour créer toutes les bases de données nécessaires
-- À exécuter en tant que superutilisateur PostgreSQL

-- Base de données principale (optionnel, pour un schéma unique)
-- CREATE DATABASE edupath;

-- Bases de données par microservice
CREATE DATABASE edupath_lms;
CREATE DATABASE edupath_prepa;
CREATE DATABASE edupath_profiler;
CREATE DATABASE edupath_predictor;
CREATE DATABASE edupath_reco;
CREATE DATABASE edupath_coach;
CREATE DATABASE mlflow;

-- Commentaires
COMMENT ON DATABASE edupath_lms IS 'Base de données pour LMSConnector - Synchronisation LMS';
COMMENT ON DATABASE edupath_prepa IS 'Base de données pour PrepaData - Traitement des données';
COMMENT ON DATABASE edupath_profiler IS 'Base de données pour StudentProfiler - Profilage ML';
COMMENT ON DATABASE edupath_predictor IS 'Base de données pour PathPredictor - Prédictions';
COMMENT ON DATABASE edupath_reco IS 'Base de données pour RecoBuilder - Recommandations';
COMMENT ON DATABASE edupath_coach IS 'Base de données pour StudentCoach - API mobile';
COMMENT ON DATABASE mlflow IS 'Base de données pour MLflow - Tracking ML';

