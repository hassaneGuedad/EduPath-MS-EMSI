-- Schéma pour RecoBuilder (edupath_reco)

\c edupath_reco;

-- Table pour les ressources pédagogiques
CREATE TABLE IF NOT EXISTS educational_resources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(500) NOT NULL,
    description TEXT,
    type VARCHAR(50) NOT NULL, -- 'video', 'document', 'exercise', 'tutorial', 'course'
    url VARCHAR(1000),
    minio_path VARCHAR(500), -- Chemin dans MinIO
    profile_type VARCHAR(50), -- Pour quel profil c'est adapté
    tags TEXT[],
    difficulty_level VARCHAR(20), -- 'beginner', 'intermediate', 'advanced'
    subject VARCHAR(255),
    duration INTEGER, -- En minutes
    language VARCHAR(10) DEFAULT 'fr',
    is_active BOOLEAN DEFAULT TRUE,
    embedding_vector REAL[], -- Embedding BERT (384 dimensions)
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_educational_resources_type ON educational_resources(type);
CREATE INDEX idx_educational_resources_profile_type ON educational_resources(profile_type);
CREATE INDEX idx_educational_resources_tags ON educational_resources USING GIN(tags);
CREATE INDEX idx_educational_resources_is_active ON educational_resources(is_active);

-- Table pour les recommandations générées
CREATE TABLE IF NOT EXISTS recommendations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id VARCHAR(100) NOT NULL,
    resource_id UUID REFERENCES educational_resources(id),
    recommendation_type VARCHAR(50) NOT NULL, -- 'tutoring', 'resource', 'monitoring', 'encouragement'
    priority VARCHAR(20) NOT NULL, -- 'low', 'medium', 'high'
    similarity_score DECIMAL(5,4), -- Score de similarité Faiss
    reason TEXT, -- Pourquoi cette recommandation
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'viewed', 'completed', 'dismissed'
    viewed_at TIMESTAMP,
    completed_at TIMESTAMP,
    feedback_rating INTEGER, -- 1-5
    generated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_recommendations_student_id ON recommendations(student_id);
CREATE INDEX idx_recommendations_resource_id ON recommendations(resource_id);
CREATE INDEX idx_recommendations_type ON recommendations(recommendation_type);
CREATE INDEX idx_recommendations_priority ON recommendations(priority);
CREATE INDEX idx_recommendations_status ON recommendations(status);
CREATE INDEX idx_recommendations_generated_at ON recommendations(generated_at);

-- Table pour l'historique des recommandations par étudiant
CREATE TABLE IF NOT EXISTS student_recommendations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id VARCHAR(100) NOT NULL,
    recommendation_id UUID REFERENCES recommendations(id),
    interaction_type VARCHAR(50), -- 'viewed', 'clicked', 'completed', 'dismissed'
    interaction_date TIMESTAMP NOT NULL DEFAULT NOW(),
    metadata JSONB
);

CREATE INDEX idx_student_recommendations_student_id ON student_recommendations(student_id);
CREATE INDEX idx_student_recommendations_interaction_date ON student_recommendations(interaction_date);

