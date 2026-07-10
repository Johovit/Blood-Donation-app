import uvicorn
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import os
import joblib
import pandas as pd
import numpy as np

app = FastAPI(title="LifeLink AI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load Models (in a real app, do this gracefully and handle FileNotFoundError)
try:
    demand_model = joblib.load('ml/models/demand_model.joblib')
except:
    demand_model = None

class DemandRequest(BaseModel):
    month: int
    day_of_week: int
    is_festival: int
    weather_index: float

class DemandResponse(BaseModel):
    predicted_demand: int

@app.get("/")
def read_root():
    return {"message": "Welcome to LifeLink AI API"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.post("/predict-demand", response_model=DemandResponse)
def predict_demand(req: DemandRequest):
    if not demand_model:
        # Fallback algorithm if model not trained/loaded
        base = 50
        festival_bump = 20 if req.is_festival else 0
        weekend_bump = 10 if req.day_of_week in [5, 6] else 0
        weather_drop = (1 - req.weather_index) * 15
        pred = int(base + festival_bump + weekend_bump - weather_drop)
        return {"predicted_demand": pred}

    df = pd.DataFrame([{
        'month': req.month,
        'day_of_week': req.day_of_week,
        'is_festival': req.is_festival,
        'weather_index': req.weather_index
    }])
    pred = int(demand_model.predict(df)[0])
    return {"predicted_demand": pred}

# Simple AI Donor Recommendation Endpoint
class DonorReq(BaseModel):
    hospital_lat: float
    hospital_lon: float
    blood_group: str

@app.post("/recommend-donors")
def recommend_donors(req: DonorReq):
    # In a real app, query Supabase for donors with matching blood group and calculate distance.
    # Here, we mock the logic for hackathon demonstration.
    mock_donors = [
        {"id": "d1", "name": "Alice Smith", "distance_km": 2.1, "score": 95},
        {"id": "d2", "name": "Bob Jones", "distance_km": 3.4, "score": 88},
        {"id": "d3", "name": "Charlie Brown", "distance_km": 5.0, "score": 75},
    ]
    return {"recommended_donors": mock_donors}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
