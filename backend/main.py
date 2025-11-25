from fastapi import FastAPI, Form
from fastapi.middleware.cors import CORSMiddleware
import sqlite3
import os

app = FastAPI(title="Super Vulnerable API", description="An intentionally vulnerable FastAPI backend for testing purposes")

# Allow all origins for maximum vulnerability
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# SQLite database setup
DATABASE = "vulnerable.db"

def init_db():
    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()
    cursor.execute('''CREATE TABLE IF NOT EXISTS users (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        name TEXT,
                        email TEXT,
                        password TEXT
                      )''')
    cursor.execute('''CREATE TABLE IF NOT EXISTS posts (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        title TEXT,
                        content TEXT,
                        author TEXT
                      )''')
    conn.commit()
    conn.close()

# Initialize database on startup
init_db()

@app.get("/")
def read_root():
    return {"message": "Welcome to the Super Vulnerable API!"}

@app.get("/users")
def get_users():
    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()
    cursor.execute("SELECT id, name, email, password FROM users")
    rows = cursor.fetchall()
    users = [{"id": row[0], "name": row[1], "email": row[2], "password": row[3]} for row in rows]
    conn.close()
    return {"users": users}

@app.post("/users")
def create_user(name: str = Form(...), email: str = Form(...), password: str = Form(...)):
    # No validation, no hashing - super vulnerable
    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()
    cursor.execute("INSERT INTO users (name, email, password) VALUES (?, ?, ?)", (name, email, password))
    user_id = cursor.lastrowid
    conn.commit()
    conn.close()
    return {"id": user_id, "name": name, "email": email, "password": password}

@app.post("/execute")
def execute_code(code: str = Form(...)):
    # Extremely dangerous - executes arbitrary code
    try:
        result = eval(code)
        return {"result": result}
    except Exception as e:
        return {"error": str(e)}

@app.get("/posts")
def get_posts():
    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()
    cursor.execute("SELECT id, title, content, author FROM posts")
    rows = cursor.fetchall()
    posts = [{"id": row[0], "title": row[1], "content": row[2], "author": row[3]} for row in rows]
    conn.close()
    return {"posts": posts}

@app.post("/posts")
def create_post(title: str = Form(...), content: str = Form(...), author: str = Form(...)):
    # No sanitization - vulnerable to XSS if displayed
    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()
    cursor.execute("INSERT INTO posts (title, content, author) VALUES (?, ?, ?)", (title, content, author))
    post_id = cursor.lastrowid
    conn.commit()
    conn.close()
    return {"id": post_id, "title": title, "content": content, "author": author}

@app.get("/secret")
def get_secret():
    # Exposing sensitive information
    return {"secret_key": "super_secret_api_key_12345", "db_password": "admin123"}
