@echo off
echo ========================================================
echo   BLOGAI STUDIO - ENTERPRISE LAUNCHER
echo ========================================================
echo.

echo [1/4] Starting PostgreSQL and Redis via Docker...
docker compose up -d postgres redis 2>nul
if %ERRORLEVEL% NEQ 0 (
    docker-compose up -d postgres redis 2>nul
)

if %ERRORLEVEL% NEQ 0 (
    echo [NOTICE] Docker command not found or Docker Desktop is not running.
    echo If using local PostgreSQL or cloud DB (e.g. Neon/Supabase), ensure DATABASE_URL in .env is set.
) else (
    echo [OK] PostgreSQL (Port 5432) and Redis (Port 6379) are active.
)

echo.
echo [2/4] Launching NestJS Backend API (Port 4000)...
start "BlogAI - Backend API (Port 4000)" cmd /k "cd apps\backend && npm run dev"

echo.
echo [3/4] Launching BullMQ Background Workers...
start "BlogAI - Background Workers (14 Queues)" cmd /k "cd apps\workers && npm run dev"

echo.
echo [4/4] Launching Next.js Frontend (Port 3000)...
start "BlogAI - Frontend Studio (Port 3000)" cmd /k "cd apps\frontend && npm run dev"

echo.
echo ========================================================
echo   ALL SERVICES LAUNCHED IN SEPARATE TERMINALS!
echo   - Frontend:  http://localhost:3000
echo   - Backend:   http://localhost:4000
echo   - Swagger:   http://localhost:4000/api/docs
echo   - Health:    http://localhost:3000/health
echo ========================================================
pause
