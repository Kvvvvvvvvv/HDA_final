@echo off
echo ========================================
echo   GlucoZap - Comprehensive Health Platform
echo   Starting All Services...
echo ========================================
echo.

REM Store the project root directory
set PROJECT_ROOT=%CD%

echo [1/8] Starting BMI Classification Service (Port 8000)...
cd /d "%PROJECT_ROOT%\backend\bmi"
start cmd /k "title BMI Service - Port 8000 & python main.py"
timeout /t 3 /nobreak >nul

echo [2/8] Starting Diabetic Retinopathy Detection (Port 8001)...
cd /d "%PROJECT_ROOT%\backend\Rethinopathy_Detection"
start cmd /k "title Retinopathy Service - Port 8001 & python main.py"
timeout /t 3 /nobreak >nul

echo [3/8] Starting Acanthosis Detection Service (Port 8002)...
cd /d "%PROJECT_ROOT%\backend\Acanthosis"
start cmd /k "title Acanthosis Service - Port 8002 & python main.py"
timeout /t 3 /nobreak >nul

echo [4/8] Starting Diabetes Questionnaire Service (Port 8003)...
cd /d "%PROJECT_ROOT%\backend\Diabetes_Questionnaire"
start cmd /k "title Questionnaire Service - Port 8003 & python main.py"
timeout /t 3 /nobreak >nul

echo [5/8] Starting Face Voice Extract Service (Port 8004)...
cd /d "%PROJECT_ROOT%\backend\Face_Voice_Extract"
start cmd /k "title Face Voice Service - Port 8004 & python main.py"
timeout /t 3 /nobreak >nul

echo [6/8] Starting Medical Report Bot Service (Port 8005)...
cd /d "%PROJECT_ROOT%\backend\Medical_Report_Bot"
start cmd /k "title Medical Report Service - Port 8005 & python main.py"
timeout /t 3 /nobreak >nul

echo [7/8] Starting Face Stress Detection Service (Port 8006)...
cd /d "%PROJECT_ROOT%\backend\Face_Stress_Detection"
start cmd /k "title Face Stress Service - Port 8006 & python main.py"
timeout /t 3 /nobreak >nul

echo [8/8] Installing and Starting Next.js Frontend (Port 3000)...
cd /d "%PROJECT_ROOT%\website"
if not exist "node_modules" (
    echo Installing frontend dependencies...
    call npm install
)
start cmd /k "title GlucoZap Frontend - Port 3000 & npm run dev"
timeout /t 5 /nobreak >nul

cd /d "%PROJECT_ROOT%"

echo.
echo ========================================
echo   All Services Started Successfully!
echo ========================================
echo.
echo Service Status:
echo ────────────────────────────────────────
echo   ✓ BMI Classification     : http://localhost:8000
echo   ✓ Retinopathy Detection  : http://localhost:8001
echo   ✓ Acanthosis Detection   : http://localhost:8002
echo   ✓ Diabetes Questionnaire : http://localhost:8003
echo   ✓ Face Voice Analysis    : http://localhost:8004
echo   ✓ Medical Report Bot     : http://localhost:8005
echo   ✓ Face Stress Detection  : http://localhost:8006
echo   ✓ Next.js Frontend       : http://localhost:3000
echo ────────────────────────────────────────
echo.
echo API Documentation:
echo   - BMI:           http://localhost:8000/docs
echo   - Retinopathy:   http://localhost:8001/docs
echo   - Acanthosis:    http://localhost:8002/docs
echo   - Questionnaire: http://localhost:8003/docs
echo   - Face Voice:    http://localhost:8004/docs
echo   - Medical Bot:   http://localhost:8005/docs
echo   - Face Stress:   http://localhost:8006/docs
echo.
echo Frontend Application:
echo   → http://localhost:3000
echo.
echo Press any key to exit this window...
pause >nul
