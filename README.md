# Super Vulnerable App

Intentionally vulnerable full-stack application for testing DeepFence AI security scanning.

**Tech Stack:**
- **Frontend:** Next.js 16 + React 19 + TypeScript + TailwindCSS
- **Backend:** FastAPI + SQLite

---

## What's Vulnerable

### Backend (`/backend/main.py`)

1. **SQL Injection** — User input directly concatenated into queries
   - Endpoint: `POST /posts` accepts unsanitized `title`, `content`, `author`
   - Endpoint: `GET /users` exposes password fields

2. **Arbitrary Code Execution** — `eval()` on user input
   - Endpoint: `POST /execute` — accepts and executes arbitrary Python code

3. **Hardcoded Secrets** — API keys and database passwords exposed
   - Endpoint: `GET /secret` returns hardcoded credentials

4. **CORS Misconfiguration** — Allows all origins
   - `allow_origins=["*"]` enables CSRF attacks

5. **No Input Validation** — No sanitization on any endpoint
   - Passwords stored in plaintext
   - No rate limiting

### Frontend (`/frontend`)

1. **Dependency Vulnerabilities** — Old versions with known CVEs
   - Next.js 16.0.4
   - React 19.2.0

2. **XSS Vulnerability** — If backend data is displayed without escaping
   - Post content from backend could contain scripts

---

## Running Locally

### Backend

```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

Server runs at `http://localhost:8000`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at `http://localhost:3000`

### Docker Compose (Both)

```bash
docker-compose up
```

---

## Testing With DeepFence

This is the canonical test target for DeepFence AI:

```bash
cd ../deepfenceai
deepfence scan ../super-vulnerable-app
```

**Expected findings:**
- ✅ SQL injection vulnerabilities detected
- ✅ Arbitrary code execution (eval usage)
- ✅ Hardcoded secrets identified
- ✅ CORS misconfiguration flagged
- ✅ Vulnerable dependencies listed
- ✅ Plaintext password storage
- ✅ Missing input validation
- ✅ Exposed endpoints revealing sensitive data

---

## Purpose

This app exists to:
1. **Validate DeepFence agents** work correctly on real vulnerabilities
2. **Generate meaningful test findings** to verify reporting
3. **Provide ground truth** for agent accuracy metrics
4. **Test against real code patterns** (not artificial ones)

Do NOT use in production. Ever.
