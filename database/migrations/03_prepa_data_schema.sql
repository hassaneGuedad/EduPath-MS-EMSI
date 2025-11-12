-- Schéma pour PrepaData (edupath_prepa)

\c edupath_prepa;

-- Table pour les indicateurs agrégés par étudiant
CREATE TABLE IF NOT EXISTS student_indicators (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id VARCHAR(100) NOT NULL UNIQUE,
    engagement_rate DECIMAL(5,2), -- Pourcentage 0-100
    success_rate DECIMAL(5,2), -- Pourcentage 0-100
    access_frequency DECIMAL(10,2), -- Nombre d'accès par semaine
    average_grade DECIMAL(5,2),
    attendance_rate DECIMAL(5,2), -- Pourcentage 0-100
    connections_per_week DECIMAL(10,2),
    average_time_spent DECIMAL(10,2), -- En minutes
    last_activity_date TIMESTAMP,
    period_start DATE NOT NULL,
    period_end DATE NOT NULL,
    calculated_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_student_indicators_student_id ON student_indicators(student_id);
CREATE INDEX idx_student_indicators_period ON student_indicators(period_start, period_end);
CREATE INDEX idx_student_indicators_engagement ON student_indicators(engagement_rate);

-- Table pour les données de session
CREATE TABLE IF NOT EXISTS session_data (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id VARCHAR(100) NOT NULL,
    session_date DATE NOT NULL,
    session_duration INTEGER, -- En minutes
    activities_count INTEGER DEFAULT 0,
    courses_accessed TEXT[], -- Array de course IDs
    assignments_completed INTEGER DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_session_data_student_id ON session_data(student_id);
CREATE INDEX idx_session_data_session_date ON session_data(session_date);

-- Table pour les logs de traitement
CREATE TABLE IF NOT EXISTS processing_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    process_type VARCHAR(50) NOT NULL, -- 'cleaning', 'aggregation', 'normalization'
    status VARCHAR(20) NOT NULL, -- 'started', 'completed', 'failed'
    records_processed INTEGER DEFAULT 0,
    started_at TIMESTAMP NOT NULL DEFAULT NOW(),
    completed_at TIMESTAMP,
    error_message TEXT,
    metadata JSONB
);

CREATE INDEX idx_processing_logs_status ON processing_logs(status);
CREATE INDEX idx_processing_logs_started_at ON processing_logs(started_at);

-- Table pour le cache des données brutes
CREATE TABLE IF NOT EXISTS raw_data_cache (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    source VARCHAR(50) NOT NULL,
    data_type VARCHAR(50) NOT NULL, -- 'students', 'grades', 'connections'
    cache_key VARCHAR(255) NOT NULL UNIQUE,
    cached_data JSONB NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_raw_data_cache_source ON raw_data_cache(source);
CREATE INDEX idx_raw_data_cache_expires_at ON raw_data_cache(expires_at);

