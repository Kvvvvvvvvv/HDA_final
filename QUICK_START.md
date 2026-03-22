# 🚀 GlucoZap - Quick Start Guide

## ✅ Current Status: ALL SERVICES RUNNING

---

## 📋 What's Running Right Now

### Backend Services (AI/ML Microservices)

| Service | Port | Purpose |
|---------|------|---------|
| Acanthosis Detection | 8000 | Skin condition analysis |
| BMI Classification | 8001 | Body mass index from facial features |
| Face Stress Detection | 8002 | Dark circles & stress indicators |
| Diabetes Questionnaire | 8003 | Risk assessment via questionnaire |
| Retinopathy Detection | 8004 | Diabetic eye disease screening |
| Medical Report Bot | 8005 | Document analysis with AI |
| Voice/Face Analysis | 8006 | Multi-modal health analysis |

### Frontend

| Application | Port | URL |
|-------------|------|-----|
| Next.js Web App | 3000 | http://localhost:3000 |

---

## 🔗 Connection Architecture

```
┌─────────────────────────────────────────┐
│         Next.js Frontend                │
│         (Port 3000)                     │
└──────────────┬──────────────────────────┘
               │
    ┌──────────┼──────────┬──────────┬──────────────┐
    │          │          │          │              │
    ▼          ▼          ▼          ▼              ▼
┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐  ┌──────────┐
│:8000   │ │:8001   │ │:8002   │ │:8003   │  │:8004     │
│Acantho-│ │BMI     │ │Face    │ │Question│  │Retinopath│
│sis     │ │Class   │ │Stress  │ │naire   │  │y         │
└────────┘ └────────┘ └────────┘ └────────┘  └──────────┘
```

All connections are **properly configured** in `.env.local`!

---

## 🎯 How to Use

### 1. Access the Web Application

Open your browser and navigate to:
```
http://localhost:3000
```

### 2. Explore Features

From the frontend, you can access:
- **Dashboard** - View patient data and analytics
- **Screening Tools** - Upload images for AI analysis
- **AI Assistant** - Chat with medical report bot
- **Reports** - Generate and view health reports

### 3. Test Individual APIs

Each backend service has interactive API documentation:

```bash
# Example: Test BMI API
http://localhost:8001/docs

# Example: Test Retinopathy API
http://localhost:8004/docs
```

---

## 🛠️ Troubleshooting

### Frontend Issues

**Problem:** Page won't load  
**Solution:** Check if backend services are running

**Problem:** API calls failing  
**Solution:** Verify ports match `.env.local` configuration

### Backend Issues

**Problem:** Model not loading  
**Solution:** Check model file paths in respective `main.py` files

**Problem:** Port already in use  
**Solution:** Kill the process or use different port

---

## 📊 Testing the System

### Quick Health Check

Test each service is responding:

```bash
# In your browser or using curl:
curl http://localhost:8000/health  # Acanthosis
curl http://localhost:8001/health  # BMI
curl http://localhost:8002/health  # Face Stress
curl http://localhost:8003/health  # Questionnaire
curl http://localhost:8004/health  # Retinopathy
curl http://localhost:8005/health  # Medical Bot
curl http://localhost:8006/health  # Voice/Face
```

All should return `{"status": "healthy"}` with model information.

---

## 🔑 Required API Keys (Optional)

For full functionality, configure these in `website/.env.local`:

### Authentication (Required for login)
- Clerk account: https://clerk.com
- Already configured with test keys

### Database (Required for data persistence)
- Supabase account: https://supabase.com
- Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### AI Features (Required for Medical Report Bot)
- GROQ API key: https://groq.com
- Set `GROQ_API_KEY`

### Voice Analysis (Optional)
- Vapi account: https://vapi.ai
- Configure Vapi tokens

---

## 💡 Pro Tips

1. **Hot Reload Enabled**: All services auto-reload on code changes
2. **API Documentation**: Each service has `/docs` endpoint for testing
3. **Logs**: Check terminal windows for service logs and errors
4. **Performance**: First prediction may be slower due to model warm-up

---

## 📝 File Structure Reference

```
GlucoZap/
├── website/                    # Frontend (Port 3000)
│   ├── app/                    # Pages
│   ├── components/             # React components
│   ├── lib/                    # Utilities
│   └── .env.local              # Environment config
│
├── backend/                    # Backend Services
│   ├── bmi/                    # Port 8001
│   ├── Acanthosis/             # Port 8000
│   ├── Diabetes_Questionnaire/ # Port 8003
│   ├── Face_Stress_Detection/  # Port 8002
│   ├── Medical_Report_Bot/     # Port 8005
│   ├── Rethinopathy_Detection/ # Port 8004
│   └── Face_Voice_Extract/     # Port 8006
│
└── ml/                         # ML Models & Training
    ├── bmi/
    ├── DiabeticRetinopathy/
    ├── Face_Stress_Detection/
    └── ...
```

---

## 🎉 You're All Set!

Your GlucoZap platform is fully operational with:
- ✅ 7 AI-powered backend services
- ✅ Modern React frontend
- ✅ Real-time health analysis
- ✅ Comprehensive ML capabilities

**Start exploring at:** http://localhost:3000

---

**Need Help?**
- Check `SYSTEM_STATUS.md` for detailed status
- Review `README.md` for project overview
- Visit API docs at `http://localhost:{PORT}/docs`
