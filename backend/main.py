from fastapi import FastAPI
from routes import account

app = FastAPI()

app.include_router(account.router)


@app.get("/")
def home():
    return {"message": "Kemu API is running"}