<p align="center">
  <img src="carcompare-frontend/src/images/logoCarCompare.png" alt="CarCompare logo" width="220">
</p>

<h1 align="center">CarCompare</h1>

<p align="center">
  <b>An AI-powered web application for comparing cars and identifying them from a photo.</b><br>
  Bachelor's thesis &middot; Faculty of Computer Science, "Alexandru Ioan Cuza" University of Iași &middot; 2025
</p>

<p align="center">
  <img alt="Java" src="https://img.shields.io/badge/Java-17-ED8B00?logo=openjdk&logoColor=white">
  <img alt="Spring Boot" src="https://img.shields.io/badge/Spring%20Boot-3.2-6DB33F?logo=springboot&logoColor=white">
  <img alt="Spring AI" src="https://img.shields.io/badge/Spring%20AI-OpenAI-412991?logo=openai&logoColor=white">
  <img alt="React" src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black">
  <img alt="MySQL" src="https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white">
  <img alt="Python" src="https://img.shields.io/badge/Python-data%20scripts-3776AB?logo=python&logoColor=white">
</p>

---

## About

Choosing a car usually means jumping between spec sheets, forums and review sites. **CarCompare** puts all of that in one place and answers three questions:

- **"Which of these two cars is better for me?"** — side-by-side comparison of technical specs **plus** an AI-generated pros & cons summary built from what real owners wrote in their reviews.
- **"What car is this?"** — upload a photo of a car you saw on the street and the app identifies its make and model, then shows the matching cars from the database with full specs.
- **"What else is out there?"** — search and filter roughly 3,800 car models by brand, body style, fuel, years, power and more.

## Key features

### Comparison based on reviews (NLP + LLM)
1. For each car, the **5 most upvoted reviews** are selected.
2. A custom keyword-extraction algorithm (`ReviewController.extractImportantPhrases`) processes them:
   - tokenizes the text and removes stopwords and short tokens;
   - keeps **bigrams** (e.g. *"engine noise"*, *"fuel efficiency"*) so meaning isn't lost;
   - **handles negation**: when it finds *"not"*, it looks ahead 1–3 words for the next meaningful term, so *"not quite the best in speed"* becomes `not speed` instead of a positive `speed`;
   - ranks phrases by frequency and keeps the **top 10**.
3. Only these key phrases (not the full reviews) are sent to OpenAI through **Spring AI**, which writes a concise, argued comparison with the pros and cons of each car. This keeps prompts short and cheap.
4. Next to the summary, a **technical comparison table** puts the specs of the two cars side by side.

### Car recognition from an image
The uploaded image is Base64-encoded and sent to the **OpenAI Vision** model (`gpt-4o`), which returns the make, model and year range. The answer is then **fuzzy-matched** against the database (brand + every model token) and the best matches are shown with photos and specs.

### Community and accounts
- Sign up / log in with **BCrypt-hashed passwords** and a password policy (at least 8 characters, an uppercase letter, a digit and a special character).
- **Forgot password** flow: a reset link with a one-time token **valid for 15 minutes** is emailed through Gmail SMTP (`JavaMailSender`).
- Logged-in users can **write, edit and delete reviews** and **upvote / downvote** other reviews. Votes decide which reviews feed the AI comparison.
- **Contact** page for sending feedback to the administrators.

### Admin panel
Admins (`is_admin` flag) can **add new cars** through a multi-section form, **delete cars**, and **remove inappropriate reviews**.

### Responsive UI
Every page adapts to phone, tablet and desktop screens.

## Architecture

```
┌──────────────────────────┐      REST / JSON       ┌─────────────────────────────────┐      JPA       ┌──────────────┐
│  React SPA (port 3000)   │  ───────────────────▶  │  Spring Boot API (port 8081)    │  ──────────▶   │    MySQL     │
│  react-router-dom, fetch │  ◀───────────────────  │  Controller → Repository → Model│  ◀──────────   │ carcompare_db│
└──────────────────────────┘     session cookie     │  Service (email), Config (CORS) │                └──────────────┘
                                                    └───────────────┬─────────────────┘
                                                                    │ Spring AI / WebClient
                                                                    ▼
                                                          OpenAI (chat + vision)
```

**Backend (Spring Boot, layered / MVC):**

| Layer | Responsibility | Examples |
|---|---|---|
| `model` | JPA entities mapped to tables | `Car`, `User`, `Review`, `ReviewVote`, `PasswordResetToken`, `ContactMessage` |
| `repository` | Data access through `JpaRepository` (CRUD + derived queries) | `CarRepository`, `ReviewRepository.findTop5ByCarIdOrderByUpvotesDesc` |
| `controller` | REST endpoints and request logic | `CarController`, `ReviewController`, `UserController`, `AiController`, `ImageIdentificationController` |
| `service` | External services | `EmailService` (password-reset emails) |
| `config` | Application setup | `WebConfig` (CORS for the React client) |

**Design patterns used:** MVC, Repository, Dependency Injection (Spring autowiring), Service Layer, Template Method (inherited JPA methods), and Observer (React `useState` / `useEffect`) on the frontend.

**Database tables:** `car`, `users`, `reviews`, `review_votes`, `contact`, `password_reset_tokens`.

## Tech stack

| Area | Technologies |
|---|---|
| Backend | Java 17, Spring Boot 3.2 (Web, Data JPA, Mail), Spring AI 0.8 (OpenAI), Spring Security Crypto (BCrypt), WebFlux `WebClient`, Maven |
| Frontend | React 18, React Router 6, JavaScript (ES6+), JSX, CSS, Axios / Fetch API |
| AI | OpenAI GPT-3.5-turbo (review summaries), GPT-4o Vision (image recognition) |
| Data | MySQL 8, MySQL Workbench, Python (pandas, mysql-connector, Pillow, requests) |
| Tools | IntelliJ IDEA, Visual Studio Code, Git |

## Dataset

Car data and image URLs come from the Kaggle dataset **[Car Models 3778](https://www.kaggle.com/datasets/eimadevyni/car-model-variants-and-images-dataset)** by Eimantas Kulbe (`data_full.csv`).

> The dataset is **not included** in this repository. All rights belong to its original authors. Download `data_full.csv` from Kaggle and place it in `carcompare-backend/import_CSV_in_mySQL/`.

Data pipeline:
- `carcompare-backend/import_CSV_in_mySQL/` — Python script that loads the CSV into the `Car` table;
- `carcompareDB.sql` — table definitions, **duplicate removal**, and the users / reviews / votes / contact / reset-token tables, with sample reviews;
- `carcompare-backend/Calculate_Medium_Width_and_Height/` — Python script that samples car images and computes their average width and height, so every page shows images at a consistent size.

## Project structure

```
Car-Compare/
├── carcompare-backend/                 # Spring Boot REST API
│   ├── src/main/java/com/carcompare/carcomparebackend/
│   │   ├── config/                     # CORS configuration
│   │   ├── controller/                 # REST controllers (cars, reviews, users, AI, image)
│   │   ├── model/                      # JPA entities
│   │   ├── repository/                 # Spring Data repositories
│   │   └── service/                    # Email service
│   ├── src/main/resources/application.properties
│   ├── import_CSV_in_mySQL/            # Python: CSV → MySQL import
│   ├── Calculate_Medium_Width_and_Height/  # Python: image size statistics
│   └── .env.example                    # Template for local secrets
├── carcompare-frontend/                # React single-page app
│   └── src/components/                 # One folder per page (.js + .css)
└── carcompareDB.sql                    # Database schema + data cleaning
```

## Getting started

### Prerequisites
- Java 17+ (the Maven wrapper is included)
- Node.js 18+ and npm
- MySQL 8
- Python 3.8+ (only for importing the dataset)
- An OpenAI API key; a Gmail account with an [App Password](https://myaccount.google.com/apppasswords) (optional, only for password-reset emails)

### 1. Database
```sql
CREATE DATABASE carcompare_db;
```
Run the `Car` table definition from `carcompareDB.sql`. Download `data_full.csv` from [Kaggle](https://www.kaggle.com/datasets/eimadevyni/car-model-variants-and-images-dataset) into `carcompare-backend/import_CSV_in_mySQL/` and import it. Then run the rest of the script (duplicate removal + the other tables):
```bash
cd carcompare-backend/import_CSV_in_mySQL
pip install pandas mysql-connector-python
DB_PASSWORD=your_mysql_password python main.py
```

### 2. Backend
```bash
cd carcompare-backend
cp .env.example .env        # then fill in your own values
./mvnw spring-boot:run      # Windows: mvnw.cmd spring-boot:run
```
The API starts at `http://localhost:8081`. Configuration is read from environment variables or from the git-ignored `carcompare-backend/.env` file:

| Variable | Description |
|---|---|
| `DB_URL` | JDBC URL (default `jdbc:mysql://localhost:3306/carcompare_db`) |
| `DB_USERNAME` / `DB_PASSWORD` | MySQL credentials |
| `MAIL_USERNAME` / `MAIL_PASSWORD` | Gmail address + App Password for reset emails |
| `OPENAI_API_KEY` | OpenAI key for review comparison and image recognition |

### 3. Frontend
```bash
cd carcompare-frontend
npm install
npm start
```
The app opens at `http://localhost:3000`.

To make an account an administrator:
```sql
UPDATE users SET is_admin = 1 WHERE email = 'you@example.com';
```

## REST API overview

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/cars/all` | All cars |
| `GET` | `/api/cars/filter` | Search with filters |
| `GET` | `/api/cars/filters` | Available filter values |
| `GET` | `/api/cars/{id}` | Car details |
| `POST` / `DELETE` | `/api/cars/add`, `/api/cars/delete/{id}` | Add / delete a car (admin) |
| `GET` | `/api/reviews/by-car/{carId}` | Reviews of a car |
| `POST` / `PUT` / `DELETE` | `/api/reviews/add`, `/edit`, `/delete/{id}` | Manage reviews |
| `POST` | `/api/reviews/vote`, `/api/reviews/unvote` | Upvote / downvote |
| `GET` | `/api/reviews/review-insights/{carId}` | Key phrases extracted from the top reviews |
| `POST` | `/api/ai/compare-reviews` | AI comparison of two cars |
| `POST` | `/api/image/identify` | Identify a car from an uploaded image |
| `POST` | `/api/users/signup`, `/login`, `/logout` | Authentication (session-based) |
| `POST` | `/api/users/forgot-password`, `/reset-password` | Password reset by email |
| `POST` | `/api/users/contact` | Send a message to the admins |

## Future work
- Personalized recommendations based on the user's searches and comparisons
- Performance and load testing, caching
- Deployment (configurable API URL, HTTPS, role checks enforced on every admin endpoint)

## Author

**Ștefan Buzdea** — [GitHub](https://github.com/StefanBuzdea)

Bachelor's thesis *"Aplicație Web pentru Compararea Inteligentă a Autoturismelor"* (Web Application for Intelligent Car Comparison), supervised by Conf. Dr. Cristian Frăsinaru, Faculty of Computer Science, "Alexandru Ioan Cuza" University of Iași, July 2025.
