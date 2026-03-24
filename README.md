Here’s a clean, professional **README.md** you can directly copy-paste into your GitHub repo 👇

---

# 🎓 Adaptive AI Study Assistant (Learns Your Weaknesses)

## 📌 Project Overview

The **Adaptive AI Study Assistant** is an intelligent learning platform designed to help students study more efficiently by focusing on their weak areas.

It analyzes quiz performance, identifies weak topics, and provides **personalized explanations, adaptive questions, and curated video resources** to improve understanding.

This project combines **AI + education** to create a smarter, more personalized learning experience.

---

## ✨ Features

* 🧠 **Quiz System**

  * Multiple Choice Questions (MCQs)
  * Basic conceptual questions

* 📊 **Weak Topic Detection**

  * Identifies topics where the user performs poorly

* 🤖 **AI-Generated Explanations**

  * Provides explanations for incorrect answers

* 🔁 **Adaptive Learning**

  * Generates more questions from weak areas

* 📈 **Progress Dashboard**

  * Tracks accuracy and improvement over time

* 🎥 **Video Recommendations**

  * Suggests learning videos based on weak topics

---

## 🛠️ Tech Stack

| Layer    | Technology               |
| -------- | ------------------------ |
| Frontend | React                    |
| Backend  | FastAPI (Python)         |
| Database | SQLite                   |
| AI/ML    | OpenAI API / HuggingFace |

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/adaptive-ai-study-assistant.git
cd adaptive-ai-study-assistant
```

---

### 2️⃣ Backend Setup (FastAPI)

```bash
cd backend
python -m venv venv
```

Activate virtual environment:

* Windows:

```bash
venv\Scripts\activate
```

* Mac/Linux:

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run backend server:

```bash
uvicorn main:app --reload
```

Backend will run at:

```
http://127.0.0.1:8000
```

---

### 3️⃣ Frontend Setup (React)

```bash
cd frontend
npm install
npm start
```

Frontend will run at:

```
http://localhost:3000
```

---

## ▶️ Running the Project Locally

1. Start the **backend server** (FastAPI)
2. Start the **frontend server** (React)
3. Open browser and go to:

```
http://localhost:3000
```

---

## 🔌 API Endpoints (Basic)

| Method | Endpoint           | Description             |
| ------ | ------------------ | ----------------------- |
| GET    | `/questions`       | Fetch quiz questions    |
| POST   | `/submit`          | Submit quiz answers     |
| GET    | `/analysis`        | Get weak topic analysis |
| GET    | `/recommendations` | Get video suggestions   |
| GET    | `/progress`        | Fetch user progress     |

---

## 🚀 Future Improvements

* 🔐 User authentication (Login/Signup)
* 📊 Advanced analytics dashboard
* 🧠 More accurate AI models for personalization
* 📱 Mobile app version
* 🌐 Multi-language support
* 🧩 Gamification (badges, streaks, rewards)

---

## 👨‍💻 Contributors
Shaurya Bhaskar
Aman Chhimwal
Akshat Sharma
Yashasvi Pandey

---


