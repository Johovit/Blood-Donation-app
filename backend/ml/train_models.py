import pandas as pd
from sklearn.ensemble import RandomForestRegressor
import joblib
import os

def train_demand_model():
    print("Training Demand Prediction Model...")
    df = pd.read_csv('data/historical_demand.csv')
    
    features = ['month', 'day_of_week', 'is_festival', 'weather_index']
    X = df[features]
    y = df['demand']
    
    model = RandomForestRegressor(n_estimators=100, random_state=42)
    model.fit(X, y)
    
    os.makedirs('models', exist_ok=True)
    joblib.dump(model, 'models/demand_model.joblib')
    print("Model saved to models/demand_model.joblib")

if __name__ == "__main__":
    train_demand_model()
