# Integration Hand-off — College Management System

## 1) Backend service
- **Folder**: `services/api`
- **Run (local)**: `uvicorn app.main:app --host 0.0.0.0 --port 8000`
- **Build image**: `docker build -t college-api .`
- **Port**: `8000`
- **Health endpoint**: `GET /api/ops/health`

## 2) Frontend service
- **Folder**: `services/web`
- **Dev**: `npm run dev`
- **Build**: `npm run build`
- **Default port**: `5173`
- **API seam to swap**: `services/web/src/api/index.ts`
  - Current export points to `./mockClient`
  - Repoint to `./liveClient` for live backend data
- **Mock files to delete after seam swap**:
  - `services/web/src/api/mockClient.ts`
  - `services/web/src/mocks/data.ts`
  - `services/web/src/api/previewState.tsx`
  - `services/web/src/components/MockStateSwitcher.tsx`

## 3) API route inventory (probe all)
- `GET /`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/students`
- `GET /api/teachers`
- `GET /api/staff`
- `GET /api/courses`
- `GET /api/attendance`
- `GET /api/examinations`
- `GET /api/fees`
- `GET /api/library/assets`
- `GET /api/timetable`
- `GET /api/notifications`
- `GET /api/analytics/dashboard`
- `GET /api/ops/health`
- `POST /api/ops/backup`
- `POST /api/ops/restore`

## 4) Database + migrations
- **Database type**: PostgreSQL
- **Connection env var**: `DATABASE_URL`
- **Migration tool**: Alembic
- **Migration directory**: `services/api/alembic/versions`
- **Rule**: Create schema migrations only. **NO seed data.**

## 5) Shared typing and client contract
- **Typed client location**: `services/web/src/api/liveClient.ts`
- **Shared type location**: `services/web/src/types/index.ts`
- No dedicated shared package yet; frontend should consume backend response shapes through `liveClient` mapping.

## 6) Service scope classification
- **Essential**
  - Frontend SPA (`services/web`)
  - FastAPI backend (`services/api`)
  - PostgreSQL datastore (`db` in `docker-compose.yml`)
- **Enhancement**
  - Nginx reverse proxy (`nginx/nginx.conf`)
  - Blob-storage integration hooks (env placeholders in backend config)

## 7) Integration checklist for next agent
1. Switch frontend API seam in `src/api/index.ts` from mock to live client.
2. Remove listed mock files/components.
3. Generate and apply DB schema migrations (no seed scripts).
4. Smoke-test every endpoint in route inventory.
5. Verify frontend + backend run together end-to-end.
