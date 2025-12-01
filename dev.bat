@echo off
echo Starting FixWizard Development Environment...

REM Start Backend
echo Starting Backend...
start "FixWizard Backend" cmd /k "python backend/src/cli.py dev"

REM Start Frontend
echo Starting Frontend...
start "FixWizard Frontend" cmd /k "python backend/src/cli.py frontend"

echo.
echo FixWizard is running!
echo Backend: http://localhost:8000
echo Frontend: http://localhost:3000
echo Developer Console: http://localhost:3000/dev
echo.
echo Close the opened terminal windows to stop the servers.
