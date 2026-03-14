# 🛡️ PhishGuard AI — Phishing Detection Chrome Extension

PhishGuard AI is a **Chrome extension-based phishing detection and cyber hygiene learning platform** that helps protect users from malicious websites and improves cybersecurity awareness.

The extension analyzes websites in real time by examining security indicators such as URL structure, domain characteristics, webpage behavior, and suspicious patterns. A machine learning model evaluates these signals and generates a **risk score**. If a potentially malicious website is detected, the extension alerts the user before sensitive information is entered.

In addition to detection, the system includes a **gamified cyber hygiene learning module** where users can improve their security knowledge through quizzes and interactive challenges.

---

## 🚀 Key Features

- Real-time phishing website detection
- URL and webpage feature analysis
- Machine learning–based risk prediction
- anomaly detection for suspicious behavior
- risk scoring engine for decision making
- browser extension alerts and warnings
- gamified cyber hygiene learning through quizzes

---

## 🧠 Detection Approach

This project implements a **hybrid security architecture** combining:

### 1. Binary Classification
A supervised machine learning model classifies websites as **legitimate or malicious** using extracted features.

Algorithms suitable for this task include:

- Random Forest  
- Gradient Boosting  
- Logistic Regression  

Random Forest works well for **tabular cybersecurity datasets**.

Example features used:

- URL length  
- domain age  
- domain reputation  
- suspicious keywords  
- number of subdomains  
- HTTPS usage  

---

### 2. Anomaly Detection

An additional anomaly detection layer identifies **unusual user or authorization behavior** that may indicate malicious activity.

Example scenario:

Normal behavior  

Suspicious behavior  

Algorithms such as **Isolation Forest** can flag such anomalies.

---

### 3. Risk Scoring Engine

Instead of relying on a single model, the system combines multiple signals to calculate a final risk score.

Example scoring model:


Decision thresholds:

| Score | Action |
|------|------|
| 0–40 | Safe |
| 40–70 | Warning |
| 70–100 | Block |

---

## 🎮 Gamified Cyber Hygiene Learning

To improve cybersecurity awareness, the extension includes a **gamified learning module**.

Users can participate in:

- phishing detection quizzes
- cybersecurity challenges
- awareness tips

Example challenge:

Correct answer:

This approach helps users develop **better cyber hygiene practices**.

---

## 🏗️ System Architecture

User Visits Website
│
▼
Chrome Extension
│
▼
Feature Extraction
(URL + DOM Features)
│
▼
Binary Classification Model
(Random Forest)
│
▼
Anomaly Detection Layer
(Isolation Forest)
│
▼
Risk Scoring Engine
│
▼
Browser Warning Alert
│
▼
Gamified Cyber Hygiene Module


---

## ⚙️ Technologies Used

| Technology | Purpose |
|-----------|--------|
| JavaScript | Chrome extension logic |
| Chrome Extension API | browser integration |
| Python | ML model training |
| scikit-learn | phishing classification |
| TensorFlow | visual analysis with CNN |
| HTML/CSS | extension UI |

---

## 🔮 Future Improvements

- deep learning based visual phishing detection
- phishing database integration
- graph-based trust analysis
- AI cybersecurity assistant

---

## 👨‍💻 Author

P Shubham Rao
Himanshee Meshram
Computer Science Engineering
