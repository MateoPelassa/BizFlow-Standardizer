INSERT INTO users (id, name, email, password_hash, role)
VALUES ('00000000-0000-0000-0000-000000000001', 'Admin Demo', 'admin@bizflow.com', '$2a$10$placeholder', 'admin')
ON CONFLICT (email) DO NOTHING;
