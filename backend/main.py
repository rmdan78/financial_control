from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine
import models
from routers import transactions

# Create tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Stream XOR CRUD App")

origins = [
    "http://localhost:5173",
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(transactions.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to Stream XOR CRUD API"}
