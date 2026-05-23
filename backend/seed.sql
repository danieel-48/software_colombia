INSERT INTO users (id, email, password)
VALUES (
  1,
  'admin@test.com',
  '$2b$12$kuVNLI3QFfN6jjI8TjZvXO7.KrfpA/qBRmVycVIN.YRDrZerlSbey'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO workspaces (id, name)
VALUES
  (1, 'Workspace Alfa'),
  (2, 'Workspace Beta')
ON CONFLICT (id) DO NOTHING;

INSERT INTO memberships (id, user_id, workspace_id, role)
VALUES
  (1, 1, 1, 'ADMIN'),
  (2, 1, 2, 'READER')
ON CONFLICT (id) DO NOTHING;

INSERT INTO projects (id, workspace_id, name, description)
VALUES
  (1, 1, 'Roadmap Q3', 'Definicion de hitos del trimestre para alfa.'),
  (2, 1, 'Implementacion API', 'Desarrollo del modulo de autenticacion y RBAC.'),
  (3, 2, 'Investigacion UX', 'Analisis de mejoras visuales para beta.')
ON CONFLICT (id) DO NOTHING;

SELECT setval(
  pg_get_serial_sequence('users', 'id'),
  COALESCE((SELECT MAX(id) FROM users), 1),
  true
);

SELECT setval(
  pg_get_serial_sequence('workspaces', 'id'),
  COALESCE((SELECT MAX(id) FROM workspaces), 1),
  true
);

SELECT setval(
  pg_get_serial_sequence('memberships', 'id'),
  COALESCE((SELECT MAX(id) FROM memberships), 1),
  true
);

SELECT setval(
  pg_get_serial_sequence('projects', 'id'),
  COALESCE((SELECT MAX(id) FROM projects), 1),
  true
);
