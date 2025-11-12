-- Schéma pour StudentCoach (edupath_coach)

\c edupath_coach;

-- Table principale des étudiants (si pas partagée avec d'autres services)
CREATE TABLE IF NOT EXISTS students (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    avatar_url VARCHAR(500),
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_students_email ON students(email);

-- Table pour le feedback des étudiants
CREATE TABLE IF NOT EXISTS student_feedback (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id VARCHAR(100) NOT NULL REFERENCES students(id),
    feedback_type VARCHAR(50) NOT NULL, -- 'general', 'recommendation', 'resource', 'course'
    content TEXT NOT NULL,
    rating INTEGER, -- 1-5
    resource_id VARCHAR(100), -- Si feedback sur une ressource
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_student_feedback_student_id ON student_feedback(student_id);
CREATE INDEX idx_student_feedback_type ON student_feedback(feedback_type);
CREATE INDEX idx_student_feedback_created_at ON student_feedback(created_at);

-- Table pour les messages motivants
CREATE TABLE IF NOT EXISTS motivational_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id VARCHAR(100) NOT NULL REFERENCES students(id),
    message_type VARCHAR(50) NOT NULL, -- 'encouragement', 'reminder', 'tip', 'challenge', 'support'
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_motivational_messages_student_id ON motivational_messages(student_id);
CREATE INDEX idx_motivational_messages_is_read ON motivational_messages(is_read);
CREATE INDEX idx_motivational_messages_created_at ON motivational_messages(created_at);

-- Table pour les préférences étudiant
CREATE TABLE IF NOT EXISTS student_preferences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id VARCHAR(100) NOT NULL UNIQUE REFERENCES students(id),
    notification_enabled BOOLEAN DEFAULT TRUE,
    notification_frequency VARCHAR(20) DEFAULT 'daily', -- 'daily', 'weekly', 'never'
    preferred_language VARCHAR(10) DEFAULT 'fr',
    preferred_resource_types TEXT[], -- Types de ressources préférées
    learning_goals TEXT[],
    metadata JSONB,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_student_preferences_student_id ON student_preferences(student_id);

-- Table pour les activités étudiantes (pour le dashboard)
CREATE TABLE IF NOT EXISTS student_activities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id VARCHAR(100) NOT NULL REFERENCES students(id),
    activity_type VARCHAR(50) NOT NULL, -- 'login', 'resource_view', 'assignment_submit', 'quiz_complete'
    activity_date TIMESTAMP NOT NULL DEFAULT NOW(),
    grade DECIMAL(5,2),
    subject VARCHAR(255),
    details JSONB
);

CREATE INDEX idx_student_activities_student_id ON student_activities(student_id);
CREATE INDEX idx_student_activities_activity_date ON student_activities(activity_date);
CREATE INDEX idx_student_activities_type ON student_activities(activity_type);

