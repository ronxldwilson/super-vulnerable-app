from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Super Vulnerable API", description="An intentionally vulnerable FastAPI backend for testing purposes")

# Allow all origins for maximum vulnerability
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage - no persistence, but vulnerable to manipulation
users = []
posts = []

@app.get("/")
def read_root():
    return {"message": "Welcome to the Super Vulnerable API!"}

@app.get("/users")
def get_users():
    return {"users": users}

@app.post("/users")
def create_user(name: str, email: str, password: str):
    # No validation, no hashing - super vulnerable
    user = {"id": len(users) + 1, "name": name, "email": email, "password": password}
    users.append(user)
    return user

@app.post("/execute")
def execute_code(code: str):
    # Extremely dangerous - executes arbitrary code
    try:
        result = eval(code)
        return {"result": result}
    except Exception as e:
        return {"error": str(e)}

@app.get("/posts")
def get_posts():
    return {"posts": posts}

@app.post("/posts")
def create_post(title: str, content: str, author: str):
    # No sanitization - vulnerable to XSS if displayed
    post = {"id": len(posts) + 1, "title": title, "content": content, "author": author}
    posts.append(post)
    return post

@app.get("/secret")
def get_secret():
    # Exposing sensitive information
    return {"secret_key": "super_secret_api_key_12345", "db_password": "admin123"}
