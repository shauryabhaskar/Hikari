# 🎮 Hikari — Adaptive AI Gamified Learning Platform

---

## 🚀 Project Overview

**Hikari** is a next-generation **AI-powered gamified learning platform** designed for BCA students.
It combines **RPG mechanics + Adaptive AI** to make learning **interactive, personalized, and engaging**.

Unlike traditional platforms, Hikari integrates:

* 🎯 XP & Levels
* 🔥 Streaks
* 🏆 Leaderboards
* 🤖 AI Tutor (Zeno)

to boost motivation and improve learning outcomes.

---

## ✨ Features

### 🎮 Gamification

* XP-based progression system
* Level unlocks & achievements
* Daily streak tracking
* Competitive leaderboards

### 🤖 AI Tutor (Zeno)

* Instant doubt solving
* Personalized explanations
* Context-aware responses

### 📊 Adaptive Learning

* Smart quiz generation
* Difficulty adjustment
* Weak topic detection

### 📈 Progress Tracking

* Performance analytics
* Accuracy monitoring
* Learning insights

---

## 🛠️ Tech Stack

| Layer      | Technology            |
| ---------- | --------------------- |
| Frontend   | HTML, CSS, JavaScript |
| Backend    | Node.js, Express.js   |
| Database   | Supabase (PostgreSQL) |
| AI Engine  | Google Gemini API     |
| Deployment | Vercel + Render       |

---

## ⚙️ Installation

### 1️⃣ Clone Repository

```
git clone https://github.com/your-username/hikari-learning-platform.git
cd hikari-learning-platform
```

---

### 2️⃣ Backend Setup

```
cd backend
npm install
```

Create `.env` file:

```
PORT=5000
SUPABASE_URL=your_url
SUPABASE_KEY=your_key
GEMINI_API_KEY=your_key
JWT_SECRET=your_secret
```

Run backend:

```
npm run dev
```

---

### 3️⃣ Frontend Setup

```
cd frontend
npm install
npm start
```

---

## ▶️ Run Project

1. Start backend
2. Start frontend
3. Open browser → http://localhost:3000

---

## 🔌 API Endpoints

| Method | Endpoint     | Description    |
| ------ | ------------ | -------------- |
| POST   | /auth/signup | Register user  |
| POST   | /auth/login  | Login          |
| GET    | /quiz        | Get quiz       |
| POST   | /submit      | Submit answers |
| GET    | /progress    | User progress  |
| GET    | /leaderboard | Rankings       |
| POST   | /ai/ask      | AI tutor       |

---

## 🧠 How It Works

1. User signs up
2. Learns concepts
3. Attempts quizzes
4. Weak areas detected
5. AI provides explanations
6. Adaptive quizzes improve learning
7. Earn XP & level up

---

## 🚀 Future Scope

* 📱 Mobile App
* 🧑‍🤝‍🧑 Multiplayer Battles
* 🌐 Multi-language Support
* 📊 Advanced Analytics
* 🎯 AI Personalization

---

## 👨‍💻 Contributors

* Aman Chhimwal
* Shaurya Bhaskar
* Akshat Sharma
* Yashasvi Pandey

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!

---

## 📜 License

This project is for academic purposes only.
