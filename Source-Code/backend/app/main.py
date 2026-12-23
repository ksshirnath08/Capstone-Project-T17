
from fastapi import FastAPI

app = FastAPI(
    title="Road Inspection System API",
    description="Backend API for road damage detection and inspection.",
    version="1.0.0"
)

@app.get("/")
def home():
    return {
        "message": "Road Inspection System API is running!"
    }

@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }
