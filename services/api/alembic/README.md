# Alembic Migrations

- Migration tool: Alembic
- Migration scripts directory: `services/api/alembic/versions`
- Create migrations with: `alembic revision --autogenerate -m "<name>"`
- Apply migrations with: `alembic upgrade head`

> Do not add seed data in migration scripts.
