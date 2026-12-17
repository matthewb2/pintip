CREATE TABLE IF NOT EXISTS projects (
    id BIGSERIAL PRIMARY KEY,
    slug VARCHAR(120) NOT NULL UNIQUE,
    title VARCHAR(100) NOT NULL,
    tagline VARCHAR(140) NOT NULL,
    category VARCHAR(30) NOT NULL,
    website_url VARCHAR(500),
    wallet_address VARCHAR(120) NOT NULL,
    network VARCHAR(30) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_projects_created_at ON projects (created_at DESC);

CREATE TABLE IF NOT EXISTS tip_transactions (
    id BIGSERIAL PRIMARY KEY,
    project_id BIGINT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    sender_address VARCHAR(120) NOT NULL,
    amount NUMERIC(36, 18) NOT NULL,
    token VARCHAR(20) NOT NULL,
    tx_hash VARCHAR(160) NOT NULL UNIQUE,
    network VARCHAR(30) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tip_tx_project_created_at ON tip_transactions (project_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_tip_tx_created_at ON tip_transactions (created_at DESC);
