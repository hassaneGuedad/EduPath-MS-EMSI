-- Schéma pour StudentProfiler (edupath_profiler)

\c edupath_profiler;

-- Table pour les profils étudiants
CREATE TABLE IF NOT EXISTS student_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id VARCHAR(100) NOT NULL UNIQUE,
    profile VARCHAR(50) NOT NULL, -- 'assidu', 'en_difficulte', 'procrastinateur', 'irregulier'
    cluster INTEGER, -- Numéro du cluster KMeans
    confidence_score DECIMAL(5,4), -- Score de confiance 0-1
    features JSONB, -- Features utilisées pour le clustering
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_student_profiles_student_id ON student_profiles(student_id);
CREATE INDEX idx_student_profiles_profile ON student_profiles(profile);
CREATE INDEX idx_student_profiles_cluster ON student_profiles(cluster);

-- Table pour les statistiques par profil
CREATE TABLE IF NOT EXISTS profile_statistics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile VARCHAR(50) NOT NULL,
    count INTEGER DEFAULT 0,
    average_grade DECIMAL(5,2),
    average_engagement DECIMAL(5,2),
    average_attendance DECIMAL(5,2),
    characteristics TEXT[], -- Array de caractéristiques
    calculated_at TIMESTAMP NOT NULL DEFAULT NOW(),
    period_start DATE NOT NULL,
    period_end DATE NOT NULL
);

CREATE INDEX idx_profile_statistics_profile ON profile_statistics(profile);
CREATE INDEX idx_profile_statistics_period ON profile_statistics(period_start, period_end);

-- Table pour l'historique des clusterings
CREATE TABLE IF NOT EXISTS clustering_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    clustering_date TIMESTAMP NOT NULL DEFAULT NOW(),
    n_clusters INTEGER NOT NULL,
    n_samples INTEGER NOT NULL,
    algorithm VARCHAR(50) DEFAULT 'KMeans',
    parameters JSONB, -- Paramètres du clustering
    metrics JSONB, -- Métriques (silhouette score, etc.)
    model_path VARCHAR(500) -- Chemin vers le modèle sauvegardé
);

CREATE INDEX idx_clustering_history_date ON clustering_history(clustering_date);

-- Table pour les features des étudiants (pour ML)
CREATE TABLE IF NOT EXISTS student_features (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id VARCHAR(100) NOT NULL,
    feature_vector REAL[], -- Array de features normalisées
    feature_names TEXT[], -- Noms des features
    extracted_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_student_features_student_id ON student_features(student_id);

