# SkillForge Deployment Guide 🚀

This repository contains **SkillForge (E-Learning Management System)** with a Spring Boot backend and an Angular frontend.

---

## 🛠️ Prerequisites

- **Java**: JDK 11 or higher (OpenJDK 17 LTS recommended)
- **Maven**: 3.8+
- **Node.js**: v18+ (tested with Node 20 & 22)
- **Docker & Docker Compose** (for containerized deployment)

---

## 🐳 Quick Start: 1-Command Docker Deployment (Recommended)

Run both Backend and Frontend containers simultaneously:

```bash
docker compose up --build -d
```

- **Frontend**: http://localhost (port 80)
- **Backend API**: http://localhost:8080
- **H2 Console**: http://localhost:8080/h2-console

To stop:
```bash
docker compose down
```

---

## 💻 Local Development Setup

### 1. Run Backend (Spring Boot)

```bash
cd "ELearningManagement - backend"
mvn spring-boot:run
```

- Backend runs at `http://localhost:8080`
- Seeded test accounts are available immediately:
  - **User**: `user@gmail.com` / `userpassword`
  - **Professor**: `professor@gmail.com` / `professorpassword`
  - **Admin**: `mlokeshprasanna@gmail.com` / `Lokeshvl@2508`

### 2. Run Frontend (Angular)

```bash
cd "ELearningManagement - frontend"
npm install --legacy-peer-deps
npm start
```

- Frontend runs at `http://localhost:4200`

---

## ☁️ Cloud Deployment Options

### Option A: Railway / Render (Easiest)

#### Backend (Railway or Render):
1. Create a new service linked to this GitHub repository.
2. Root Directory: `ELearningManagement - backend`
3. Build Command: `mvn clean package -DskipTests`
4. Start Command: `java -jar target/ELearningManagement-1.0.0.jar`
5. Port: `8080`

#### Frontend (Vercel / Netlify / Render):
1. Link to the same GitHub repository.
2. Root Directory: `ELearningManagement - frontend`
3. Build Command: `npm run build`
4. Output Directory: `dist/ElearningManagement`
5. Configure `environment.prod.ts` with your backend's deployed URL.

---

### Option B: Cloud VPS (AWS EC2, DigitalOcean Droplet, Linode)

1. SSH into your VPS:
   ```bash
   ssh ubuntu@your-server-ip
   ```
2. Clone repository:
   ```bash
   git clone https://github.com/LOKESHPRASANNA/SkillForge.git
   cd SkillForge
   ```
3. Run with Docker Compose:
   ```bash
   docker compose up --build -d
   ```
4. Configure domain and SSL using Nginx Certbot.

---

## 🔒 Default Credentials Summary

| Role | Email | Password |
|---|---|---|
| **Admin** | `mlokeshprasanna@gmail.com` | `Lokeshvl@2508` |
| **Professor** | `professor@gmail.com` | `professorpassword` |
| **Student / User** | `user@gmail.com` | `userpassword` |
