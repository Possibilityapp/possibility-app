
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT
);

CREATE TABLE events (
  id SERIAL PRIMARY KEY,
  user_id UUID,
  type TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
