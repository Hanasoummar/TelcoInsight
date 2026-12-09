# TelcoInsight

### End-to-End Customer Churn Prediction Platform

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.11-3776AB?logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi&logoColor=white" />
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/XGBoost-Machine%20Learning-EC6B23" />
  <img src="https://img.shields.io/badge/Docker-Containerization-2496ED?logo=docker&logoColor=white" />
  <img src="https://img.shields.io/badge/GitHub%20Actions-CI-2088FF?logo=githubactions&logoColor=white" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Project-MLOps-blueviolet" />
  <img src="https://img.shields.io/badge/CI-Passing-success" />
</p>

<p align="center">
  An end-to-end Machine Learning and MLOps project that predicts customer churn using XGBoost and delivers predictions through an interactive web application.
</p>

<p align="center">
  <a href="https://github.com/Hanasoummar/TelcoInsight/actions">
    <img src="https://github.com/Hanasoummar/TelcoInsight/actions/workflows/ci.yml/badge.svg" alt="CI Pipeline Status" />
  </a>
  <a href="https://github.com/Hanasoummar/TelcoInsight">
    <img src="https://img.shields.io/github/repo-size/Hanasoummar/TelcoInsight" alt="Repository Size" />
  </a>
  <a href="https://github.com/Hanasoummar/TelcoInsight/commits/main">
    <img src="https://img.shields.io/github/last-commit/Hanasoummar/TelcoInsight" alt="Last Commit" />
  </a>
</p>

---

## Table of Contents

- [Overview](#overview)
- [Business Problem](#business-problem)
- [Project Objectives](#project-objectives)
- [Application Screenshots](#application-screenshots)
- [Solution Architecture](#solution-architecture)
- [Dataset](#dataset)
- [Machine Learning Methodology](#machine-learning-methodology)
- [Model Performance](#model-performance)
- [Application Features](#application-features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Running with Docker](#running-with-docker)
- [API Documentation](#api-documentation)
- [Continuous Integration](#continuous-integration)
- [Future Improvements](#future-improvements)
- [Author](#author)

---

## Overview

Customer churn is a major challenge for telecommunications companies. Identifying customers who are likely to leave allows businesses to take proactive retention measures and improve customer relationships.

**TelcoInsight** is a machine learning application designed to estimate customer churn probability based on customer characteristics, subscribed services, account information, and billing behavior.

The project follows an end-to-end approach, covering data preparation, model development, evaluation, API development, frontend integration, containerization, and automated testing.

## Business Problem

**Can we identify customers who are likely to churn using their demographic, service, contract, and billing information?**

TelcoInsight addresses this problem through a binary classification model that estimates the likelihood of customer churn.

The solution aims to support business teams in:

- Prioritizing customers with a high churn risk.
- Identifying potential retention opportunities.
- Supporting proactive customer engagement.
- Making data-driven retention decisions.

## Project Objectives

| Area | Objectives |
|---|---|
| Machine Learning | Data preparation, feature engineering, XGBoost training and evaluation |
| Backend | FastAPI REST API, model inference and input validation |
| Frontend | Interactive React dashboard and prediction interface |
| Infrastructure | Docker, Docker Compose and Nginx |
| MLOps | Automated tests and Docker builds using GitHub Actions |

## Application Screenshots

The following screenshots illustrate the main application interfaces and project components.

Screenshots are stored in `docs/screenshots/`.

### Overview Dashboard

![Overview Dashboard](docs/screenshots/overview.png)

### Customer Prediction

![Prediction Form](docs/screenshots/prediction-form.png)

### Prediction Result

![Prediction Result](docs/screenshots/prediction-result.png)

### Model Performance

![Model Performance](docs/screenshots/performance.png)

### About Page

![About Page](docs/screenshots/about.png)
---

## Solution Architecture

![TelcoInsight Architecture](docs/screenshots/architecture.png)

The application is organized into four main layers:

- **Machine Learning:** XGBoost model, preprocessing and prediction.
- **Backend:** FastAPI endpoints and inference services.
- **Frontend:** React dashboard, prediction form and visualizations.
- **Infrastructure:** Docker, Nginx, Docker Compose and GitHub Actions.

## Dataset

The project uses the Telco Customer Churn dataset.

| Property | Value |
|---|---:|
| Total records | 7,043 |
| Original columns | 21 |
| Target variable | Churn |
| Problem type | Binary classification |

The dataset contains customer demographics, account tenure, contract information, subscribed services, payment methods and billing information.

## Machine Learning Methodology

**Selected Model:** XGBoost Classifier

### Data Split

The dataset was divided into training, validation and test sets using stratified sampling.

| Dataset | Records |
|---|---:|
| Training | 4,507 |
| Validation | 1,127 |
| Testing | 1,409 |

### Selected Hyperparameters

| Parameter | Value |
|---|---:|
| `n_estimators` | 500 |
| `max_depth` | 2 |
| `learning_rate` | 0.03 |
| `subsample` | 0.8 |
| `colsample_bytree` | 0.7 |
| `min_child_weight` | 1 |
| `scale_pos_weight` | 2.7 |

**Classification threshold:** 0.60

## Model Performance

The following metrics were obtained during the final evaluation on the held-out test dataset.

| Metric | Result |
|---|---:|
| Accuracy | 78.64% |
| Precision | 58.02% |
| Recall | 70.59% |
| F1-score | 63.69% |
| ROC-AUC | 83.84% |

The model provides a useful basis for identifying customers with a higher likelihood of churn. Its predictions are intended to support business decisions rather than guarantee retention outcomes.

## Application Features

- Interactive churn overview dashboard.
- Customer churn prediction.
- Churn probability estimation.
- Customer risk-level classification.
- Model evaluation visualizations.
- Retention-oriented recommendations.
- REST API integration.

## Technology Stack

| Category | Technologies |
|---|---|
| Programming | Python, JavaScript |
| Data Processing | Pandas, NumPy |
| Machine Learning | Scikit-learn, XGBoost |
| Experiment Tracking | MLflow |
| Data Validation | Great Expectations |
| Backend | FastAPI, Pydantic, Uvicorn |
| Frontend | React, Vite, Axios |
| Visualization | React-based charts |
| Containerization | Docker, Docker Compose |
| Web Server | Nginx |
| CI | GitHub Actions |
| Testing | Pytest |
| Version Control | Git, GitHub |

## Project Structure

```text
TelcoInsight/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── artifacts/
│   ├── xgboost_model.pkl
│   └── preprocessor.pkl
│
├── data/
│   ├── raw/
│   └── processed/
│
├── docs/
│   └── screenshots/
│
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
│
├── notebooks/
├── scripts/
│
├── src/
│   ├── api/
│   └── serving/
│
├── tests/
│
├── .dockerignore
├── .gitignore
├── Dockerfile
├── docker-compose.yaml
├── requirements.txt
├── requirements-serving.txt
└── README.md
```

## Getting Started

### Prerequisites

Make sure the following tools are installed:

- Python 3.11
- Node.js 22
- npm
- Git
- Docker Desktop (for containerized execution)

### 1. Clone the Repository

```bash
git clone https://github.com/Hanasoummar/TelcoInsight.git
cd TelcoInsight
```

### 2. Backend Setup

Create and activate a virtual environment:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

Install the serving dependencies:

```bash
python -m pip install --upgrade pip
pip install -r requirements-serving.txt
```

Start the FastAPI application:

```bash
uvicorn src.api.main:app --reload
```

The backend will be available at:

`http://localhost:8000`

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
npm ci
npm run dev
```

The frontend will be available at the local URL displayed by Vite, usually:

`http://localhost:5173`

## Running with Docker

Docker Compose allows you to build and run the frontend and backend services together.

### Build and Start Services

```bash
docker compose up --build
```

### Run in Detached Mode

```bash
docker compose up --build -d
```

### Application URLs

| Service | URL |
|---|---|
| Frontend | [http://localhost](http://localhost) |
| Backend | [http://localhost:8000](http://localhost:8000) |
| Swagger UI | [http://localhost:8000/docs](http://localhost:8000/docs) |
| Health Check (through Nginx) | [http://localhost/health/](http://localhost/health/) |

### Check Running Containers

```bash
docker compose ps
```

### View Container Logs

```bash
docker compose logs -f
```

### Stop Services

```bash
docker compose down
```

## API Documentation

The backend exposes REST API endpoints through FastAPI.

### Health Check

**Endpoint:** `GET /health/`

Example response:

```json
{
  "status": "healthy"
}
```

### Churn Prediction

**Endpoint:** `POST /predictions/predict`

The prediction endpoint:

1. Validates the submitted customer information.
2. Applies the saved preprocessing pipeline.
3. Generates a churn prediction and probability.
4. Assigns a customer risk level using the configured threshold.

### Interactive API Documentation

FastAPI provides interactive API documentation through Swagger UI:

`http://localhost:8000/docs`

## Continuous Integration

GitHub Actions automates the project's validation process.

### Trigger Events

- Push events targeting the `main` branch.
- Pull requests targeting the `main` branch.

### Pipeline Stages

| Stage | Automated Task |
|---|---|
| Backend Tests | Install Python dependencies and execute Pytest |
| Frontend Validation | Install npm packages, run lint and build |
| Docker Validation | Build backend and frontend images |

All three CI jobs have successfully completed in GitHub Actions.

[View the GitHub Actions Pipeline](https://github.com/Hanasoummar/TelcoInsight/actions)

## Future Improvements

Potential improvements include:

- Cloud deployment.
- Continuous deployment.
- Model and data drift monitoring.
- Model versioning and registry improvements.
- Docker Compose integration tests.
- Customer retention analytics.

## Author

**Hana Soummar**

*Data Scientist | AI Engineer*

- Portfolio: [hana-soummar.vercel.app](https://hana-soummar.vercel.app/)
- LinkedIn: [Hana Soummar](https://www.linkedin.com/in/hana-soummar/)
- GitHub: [Hanasoummar](https://github.com/Hanasoummar)

---

<p align="center">
  <strong>TelcoInsight</strong><br/>
  Turning customer data into actionable churn insights.
</p>