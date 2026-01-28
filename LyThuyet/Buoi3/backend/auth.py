from passlib.context import CryptContext
from jose import jwt

SECRET = "secret"
pwd = CryptContext(schemes=["bcrypt"])

def hash_pw(p):
    return pwd.hash(p)

def verify_pw(p, h):
    return pwd.verify(p, h)

def create_token(username):
    return jwt.encode({"sub": username}, SECRET)
