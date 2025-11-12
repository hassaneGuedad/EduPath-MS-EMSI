-- Schéma pour PathPredictor (edupath_predictor)

\c edupath_predictor;

-- Table pour les prédictions
CREATE TABLE IF NOT EXISTS predictions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id VARCHAR(100) NOT NULL,
    module_id VARCHAR(100),
    success_probability DECIMAL(5,4) NOT NULL, -- 0-1
    risk_level VARCHAR(20) NOT NULL, -- 'low', 'medium', 'high'
    predicted_grade DECIMAL(5,2),
    features_used JSONB,
    model_version VARCHAR(50),
    predicted_at TIMESTAMP NOT NULL DEFAULT NOW(),
    expires_at TIMESTAMP -- Prédiction valide jusqu'à cette date
);

CREATE INDEX idx_predictions_student_id ON predictions(student_id);
CREATE INDEX idx_predictions_module_id ON predictions(module_id);
CREATE INDEX idx_predictions_risk_level ON predictions(risk_level);
CREATE INDEX idx_predictions_predicted_at ON predictions(predicted_at);

-- Table pour les alertes
CREATE TABLE IF NOT EXISTS alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id VARCHAR(100) NOT NULL,
    alert_type VARCHAR(50) NOT NULL, -- 'high_risk', 'medium_risk', 'low_engagement', etc.
    severity VARCHAR(20) NOT NULL, -- 'low', 'medium', 'high', 'critical'
    message TEXT NOT NULL,
    prediction_id UUID REFERENCES predictions(id),
    acknowledged BOOLEAN DEFAULT FALSE,
    acknowledged_at TIMESTAMP,
    acknowledged_by VARCHAR(100),
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_alerts_student_id ON alerts(student_id);
CREATE INDEX idx_alerts_alert_type ON alerts(alert_type);
CREATE INDEX idx_alerts_severity ON alerts(severity);
CREATE INDEX idx_alerts_acknowledged ON alerts(acknowledged);
CREATE INDEX idx_alerts_created_at ON alerts(created_at);

-- Table pour l'historique des modèles
CREATE TABLE IF NOT EXISTS model_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    model_name VARCHAR(100) NOT NULL,
    model_version VARCHAR(50) NOT NULL,
    model_type VARCHAR(50) DEFAULT 'XGBoost',
    mlflow_run_id VARCHAR(100),
    training_date TIMESTAMP NOT NULL DEFAULT NOW(),
    accuracy DECIMAL(5,4),
    precision DECIMAL(5,4),
    recall DECIMAL(5,4),
    f1_score DECIMAL(5,4),
    n_samples INTEGER,
    features_used TEXT[],
    model_path VARCHAR(500),
    is_active BOOLEAN DEFAULT FALSE,
    metadata JSONB
);

CREATE INDEX idx_model_history_model_name ON model_history(model_name);
CREATE INDEX idx_model_history_training_date ON model_history(training_date);
CREATE INDEX idx_model_history_is_active ON model_history(is_active);

-- Table pour les données d'entraînement
CREATE TABLE IF NOT EXISTS training_data (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id VARCHAR(100) NOT NULL,
    engagement_rate DECIMAL(5,2),
    success_rate DECIMAL(5,2),
    access_frequency DECIMAL(10,2),
    average_grade DECIMAL(5,2),
    attendance_rate DECIMAL(5,2),
    connections_per_week DECIMAL(10,2),
    final_grade DECIMAL(5,2), -- Target variable
    success BOOLEAN, -- 1 si final_grade >= 10, 0 sinon
    module_id VARCHAR(100),
    period_start DATE,
    period_end DATE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_training_data_student_id ON training_data(student_id);
CREATE INDEX idx_training_data_module_id ON training_data(module_id);
CREATE INDEX idx_training_data_success ON training_data(success);

