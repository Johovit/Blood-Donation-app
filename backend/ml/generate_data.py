import pandas as pd
import numpy as np
import os
from datetime import datetime, timedelta

def generate_mock_data():
    np.random.seed(42)
    # Generate 12 months of historical data
    dates = pd.date_range(end=datetime.now(), periods=365)
    
    # Simple feature engineering for blood demand
    data = {
        'date': dates,
        'month': dates.month,
        'day_of_week': dates.dayofweek,
        'is_festival': np.random.choice([0, 1], size=365, p=[0.95, 0.05]),
        'weather_index': np.random.uniform(0, 1, 365) # 0 is bad, 1 is good
    }
    
    df = pd.DataFrame(data)
    
    # Target variable: blood demand (units)
    # Logic: Higher in festivals, slightly higher on weekends, lower on bad weather
    base_demand = 50
    df['demand'] = base_demand + (df['is_festival'] * 20) + (df['day_of_week'].isin([5, 6]) * 10) - ((1 - df['weather_index']) * 15)
    df['demand'] = df['demand'] + np.random.normal(0, 5, 365) # add noise
    df['demand'] = df['demand'].astype(int)
    
    # Save to CSV
    os.makedirs('data', exist_ok=True)
    df.to_csv('data/historical_demand.csv', index=False)
    print("Mock demand data generated: data/historical_demand.csv")

if __name__ == "__main__":
    generate_mock_data()
