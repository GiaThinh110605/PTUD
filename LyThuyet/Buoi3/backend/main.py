from fastapi import FastAPI, Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from database import SessionLocal, engine
from models import Base, User, Todo
from auth import hash_pw, verify_pw, create_token
from pydantic import BaseModel
from jose import jwt
from fastapi.middleware.cors import CORSMiddleware


Base.metadata.create_all(bind=engine)

app = FastAPI()
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")
SECRET = "secret"

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # cho phép mọi frontend
    allow_credentials=True,
    allow_methods=["*"],   # cho phép OPTIONS, POST, GET...
    allow_headers=["*"],
)


def get_db():
    db = SessionLocal()
    try: yield db
    finally: db.close()

def get_user(token: str, db: Session):
    try:
        username = jwt.decode(token, SECRET)["sub"]
        return db.query(User).filter(User.username == username).first()
    except:
        raise HTTPException(401)

class Auth(BaseModel):
    username: str
    password: str

class TodoIn(BaseModel):
    text: str

@app.post("/register")
def register(a: Auth, db: Session = Depends(get_db)):
    db.add(User(username=a.username, password=hash_pw(a.password)))
    db.commit()
    return {"ok": True}

@app.post("/login")
def login(a: Auth, db: Session = Depends(get_db)):
    u = db.query(User).filter(User.username == a.username).first()
    if not u or not verify_pw(a.password, u.password):
        raise HTTPException(401)
    return {"access_token": create_token(u.username)}
def get_current_user():
    # tạm thời hard-code để test
    return "demo_user"

@app.get("/todos")
def get_todos(user: str = Depends(get_current_user)):
    return {
        "user": user,
        "todos": []
    }

@app.post("/todos")
def add(todo: TodoIn, token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    user = get_user(token, db)
    t = Todo(text=todo.text, user_id=user.id)
    db.add(t)
    db.commit()
    return t

@app.delete("/todos/{id}")
def delete(id: int, token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    user = get_user(token, db)
    db.query(Todo).filter(Todo.id == id, Todo.user_id == user.id).delete()
    db.commit()
