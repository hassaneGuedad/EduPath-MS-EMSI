-- Schéma pour LMSConnector (edupath_lms)

\c edupath_lms;

-- Table pour les logs de synchronisation
CREATE TABLE IF NOT EXISTS sync_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    source VARCHAR(50) NOT NULL, -- 'moodle', 'canvas', etc.
    status VARCHAR(20) NOT NULL, -- 'in_progress', 'completed', 'failed'
    started_at TIMESTAMP NOT NULL DEFAULT NOW(),
    completed_at TIMESTAMP,
    error_message TEXT,
    records_synced INTEGER DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_sync_logs_status ON sync_logs(status);
CREATE INDEX idx_sync_logs_source ON sync_logs(source);
CREATE INDEX idx_sync_logs_started_at ON sync_logs(started_at);

-- Table pour les données brutes des étudiants
CREATE TABLE IF NOT EXISTS raw_student_data (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id VARCHAR(100) NOT NULL,
    lms_student_id VARCHAR(100), -- ID dans le LMS source
    name VARCHAR(255),
    email VARCHAR(255),
    source VARCHAR(50) NOT NULL, -- 'moodle', 'canvas'
    raw_data JSONB, -- Données brutes du LMS
    synced_at TIMESTAMP NOT NULL DEFAULT NOW(),
    sync_id UUID REFERENCES sync_logs(id)
);

CREATE INDEX idx_raw_student_data_student_id ON raw_student_data(student_id);
CREATE INDEX idx_raw_student_data_source ON raw_student_data(source);
CREATE INDEX idx_raw_student_data_synced_at ON raw_student_data(synced_at);

-- Table pour les notes brutes
CREATE TABLE IF NOT EXISTS raw_grades (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id VARCHAR(100) NOT NULL,
    course_id VARCHAR(100),
    assignment_id VARCHAR(100),
    grade DECIMAL(5,2),
    max_grade DECIMAL(5,2),
    subject VARCHAR(255),
    date TIMESTAMP,
    source VARCHAR(50) NOT NULL,
    raw_data JSONB,
    synced_at TIMESTAMP NOT NULL DEFAULT NOW(),
    sync_id UUID REFERENCES sync_logs(id)
);

CREATE INDEX idx_raw_grades_student_id ON raw_grades(student_id);
CREATE INDEX idx_raw_grades_date ON raw_grades(date);
CREATE INDEX idx_raw_grades_source ON raw_grades(source);

-- Table pour les logs de connexion
CREATE TABLE IF NOT EXISTS raw_connections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id VARCHAR(100) NOT NULL,
    connection_time TIMESTAMP NOT NULL,
    ip_address VARCHAR(45),
    user_agent TEXT,
    source VARCHAR(50) NOT NULL,
    raw_data JSONB,
    synced_at TIMESTAMP NOT NULL DEFAULT NOW(),
    sync_id UUID REFERENCES sync_logs(id)
);

CREATE INDEX idx_raw_connections_student_id ON raw_connections(student_id);
CREATE INDEX idx_raw_connections_connection_time ON raw_connections(connection_time);
CREATE INDEX idx_raw_connections_source ON raw_connections(source);

-- Table pour les identifiants OAuth2
CREATE TABLE IF NOT EXISTS lms_credentials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lms_type VARCHAR(50) NOT NULL, -- 'moodle', 'canvas'
    institution_name VARCHAR(255),
    api_key TEXT, -- Pour Moodle
    access_token TEXT, -- Pour Canvas OAuth2
    refresh_token TEXT,
    token_expires_at TIMESTAMP,
    base_url VARCHAR(500) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_lms_credentials_lms_type ON lms_credentials(lms_type);
CREATE INDEX idx_lms_credentials_is_active ON lms_credentials(is_active);

