-- Users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- API keys (no expiry, no restrictions)
CREATE TABLE api_keys (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    key VARCHAR(100) UNIQUE NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    provider VARCHAR(50) DEFAULT 'dark_ai'
);

-- Dark AI API routes
CREATE TABLE model_routes (
    id SERIAL PRIMARY KEY,
    provider VARCHAR(50) NOT NULL,
    endpoint VARCHAR(100) NOT NULL,
    api_key_required BOOLEAN DEFAULT FALSE
);

-- Usage tracking (no limits)
CREATE TABLE usage_records (
    id SERIAL PRIMARY KEY,
    api_key_id INTEGER REFERENCES api_keys(id) ON DELETE CASCADE,
    model VARCHAR(50),
    tokens INT,
    created_at TIMESTAMP DEFAULT NOW()
);
