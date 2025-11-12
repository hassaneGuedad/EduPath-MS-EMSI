"""
PathPredictor Microservice
Prédit les probabilités de réussite/échec d'un étudiant
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import os
from dotenv import load_dotenv
from src.database import init_db
from src.routes import predictor_routes

load_dotenv()

@asynccontextmanager
async def lifespan(app: FastAPI):
    await init_db()
    yield

app = FastAPI(
    title="PathPredictor API",
    description="Microservice pour la prédiction des trajectoires d'apprentissage",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health_check():
    return {"status": "ok", "service": "PathPredictor"}

app.include_router(predictor_routes.router, prefix="/api/predictor", tags=["predictor"])

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=int(os.getenv("PORT", 3004)))

