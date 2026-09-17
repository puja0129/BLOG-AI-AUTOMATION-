@echo off
echo ========================================================
echo   Starting PostgreSQL 16 (pgvector) & Redis 7.2
echo ========================================================
echo.

docker compose up -d postgres redis 2>nul
if %ERRORLEVEL% NEQ 0 (
    docker-compose up -d postgres redis 2>nul
)

if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Neither 'docker compose' nor 'docker-compose' is recognized,
    echo or Docker Desktop is not currently running.
    echo.
    echo Solutions:
    echo 1. If you have Docker Desktop: Open Docker Desktop and wait until it starts.
    echo 2. Try running: docker compose up -d postgres redis
    echo 3. If you do NOT have Docker: You can use a free cloud Postgres & Redis
    echo    (e.g., Supabase / Neon for Postgres, and Upstash for Redis)
    echo    and simply put their connection URLs in your .env file!
) else (
    echo [SUCCESS] Databases are up and running!
    echo PostgreSQL: localhost:5432
    echo Redis:      localhost:6379
)

echo.
pause
