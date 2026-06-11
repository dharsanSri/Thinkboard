import os
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

# Load environment variables
load_dotenv(dotenv_path="src/.env")

from src.config.db import connect_db, close_db
from src.routes.notes_routes import router as notes_router

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Connect to MongoDB
    await connect_db()
    yield
    # Shutdown: Close MongoDB connection
    await close_db()

app = FastAPI(
    title="Thinkboard API",
    description="FastAPI Backend for Thinkboard",
    version="1.0.0",
    lifespan=lifespan
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routes
app.include_router(notes_router, prefix="/api/notes", tags=["Notes"])

@app.get("/")
async def root():
    return {"message": "Welcome to Thinkboard FastAPI Backend!"}

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 5001))
    uvicorn.run("src.main:app", host="127.0.0.1", port=port, reload=True)
