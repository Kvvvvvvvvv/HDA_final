@echo off
echo Starting GlucoZap Project...

echo Installing frontend dependencies...
cd website
call npm install
echo Starting Frontend...
start cmd /k "npm run dev"
cd ..

echo Installing and Starting Backend Services...

cd backend\bmi
call pip install -r requirements.txt
start cmd /k "python -m uvicorn main:app --port 8000 --reload"
cd ..\..

cd backend\Diabetes_Questionnaire
call pip install -r requirements.txt
start cmd /k "python -m uvicorn main:app --port 8003 --reload"
cd ..\..

cd backend\Rethinopathy_Detection
call pip install -r requirements.txt
start cmd /k "python -m uvicorn main:app --port 8001 --reload"
cd ..\..

cd backend\Acanthosis
call pip install -r requirements.txt
start cmd /k "python -m uvicorn main:app --port 8002 --reload"
cd ..\..

cd backend\Face_Stress_Detection
call pip install -r requirements.txt
start cmd /k "python -m uvicorn main:app --port 8005 --reload"
cd ..\..

cd backend\Medical_Report_Bot
call pip install -r requirements.txt
start cmd /k "python -m uvicorn main:app --port 8006 --reload"
cd ..\..

cd backend\Face_Voice_Extract
:: Face_Voice_Extract does not have a requirements.txt so we skip pip install, or we can just ignore failure
start cmd /k "python -m uvicorn main:app --port 8004 --reload"
cd ..\..

echo All services started!
