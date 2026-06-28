# 🤖 AI Recruiter – AI-Powered Resume Screening & Candidate Ranking

## 📌 Overview

AI Recruiter is an AI-powered recruitment platform that automates resume screening and candidate ranking using **Google Gemini AI**, **Natural Language Processing (NLP)**, and **semantic skill matching**.

The system extracts structured information from resumes, analyzes job descriptions, matches candidates based on required skills, education, and experience, and ranks applicants to assist recruiters in making faster and more informed hiring decisions.

---

# ✨ Features

* 📄 Upload and parse PDF resumes
* 🤖 AI-powered resume information extraction using Google Gemini
* 💼 Job description analysis
* 🎯 Candidate-job matching
* 📊 Resume ranking based on skills, education, and experience
* 🔍 Semantic skill matching
* ⚡ REST APIs built with FastAPI
* 🌐 Simple HTML/CSS/JavaScript frontend
* 📑 Interactive API documentation with Swagger UI

---

# 🛠️ Tech Stack

### Backend

* Python
* FastAPI
* Google Gemini API
* PyMuPDF (fitz)
* Pydantic
* Python Dotenv

### AI / Machine Learning

* Google Gemini 2.5 Flash
* Sentence Transformers
* NLP
* Semantic Similarity

### Frontend

* HTML5
* CSS3
* JavaScript

### Development Tools

* Git
* GitHub
* VS Code

---

# 📂 Project Structure

```text
AI-Recruiter/
│
├── backend/
│   ├── app/
│   ├── data/
│   ├── requirements.txt
│   └── ...
│
├── frontend/
│   ├── css/
│   ├── js/
│   ├── images/
│   ├── index.html
│   ├── upload.html
│   ├── analyze.html
│   └── ranking.html
│
├── screenshots/
├── README.md
├── requirements.txt
└── .gitignore
```

---

# 🚀 System Workflow

```text
Resume Upload
      │
      ▼
Resume Parsing
      │
      ▼
Google Gemini AI
      │
      ▼
Structured Candidate Profile
      │
      ▼
Job Description Analysis
      │
      ▼
Semantic Skill Matching
      │
      ▼
Candidate Ranking
      │
      ▼
Top Ranked Candidates
```

---

# 🔌 API Endpoints

| Method | Endpoint                     | Description                   |
| ------ | ---------------------------- | ----------------------------- |
| POST   | `/upload-resume/`            | Upload a resume               |
| GET    | `/read-resume/{filename}`    | Read uploaded resume          |
| GET    | `/analyze-resume/{filename}` | Extract candidate information |
| POST   | `/analyze-job-description/`  | Analyze job description       |
| POST   | `/match-candidate/`          | Match a candidate with a job  |
| POST   | `/rank-candidates/`          | Rank uploaded resumes         |
| POST   | `/rank-dataset/`             | Rank candidates from dataset  |

---

# ⚙️ Installation

## Clone the Repository

```bash
git clone https://github.com/<YOUR_GITHUB_USERNAME>/AI-Recruiter.git
cd AI-Recruiter
```

## Create Virtual Environment

```bash
python -m venv venv
```

Windows

```bash
venv\Scripts\activate
```

Linux / macOS

```bash
source venv/bin/activate
```

## Install Dependencies

```bash
pip install -r requirements.txt
```

## Configure Environment Variables

Create a `.env` file inside the backend directory:

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

## Run the Backend

```bash
cd backend
uvicorn app.main:app --reload
```

Backend:

```
http://127.0.0.1:8000
```

Swagger Documentation:

```
http://127.0.0.1:8000/docs
```

## Run the Frontend

Open the `frontend` folder using the **Live Server** extension in VS Code.

---

# 📸 Screenshots

Add screenshots in the `screenshots/` folder and update this section.

Suggested screenshots:

* Home Page
* Upload Resume Page
* Resume Analysis
* Swagger API Documentation
* Candidate Ranking
* Project Folder Structure

---

# 🎯 Future Enhancements

* ATS Compatibility Score
* Resume Recommendation Engine
* AI Interview Question Generator
* Recruiter Dashboard
* Authentication & Authorization
* Email Notifications
* PDF Report Generation
* Cloud Deployment (AWS / Azure)

---

# 👩‍💻 Author

**Tadisetti Sri Sai Rishita**

B.Tech Computer Science Engineering

AI & Machine Learning Enthusiast

---

# 🙏 Acknowledgements

* Google Gemini API
* FastAPI
* PyMuPDF
* Sentence Transformers
* Open Source Community
