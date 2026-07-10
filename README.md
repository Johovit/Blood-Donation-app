# LifeLink AI - Blood Donation Management Platform

LifeLink AI is a production-ready, modern, scalable Blood Donation platform connecting donors, hospitals, and blood banks in real-time. It leverages Artificial Intelligence to forecast blood demand and intelligently recommend the best donors for emergency requests.

## Tech Stack
* **Frontend**: React 19, Vite, TypeScript, Tailwind CSS, shadcn/ui, React Router.
* **Backend**: FastAPI, Python, scikit-learn, joblib, pandas.
* **Database & Auth**: Supabase (PostgreSQL, Row Level Security, Auth).

## Architecture

The project is structured as a monorepo:
* `frontend/`: The React web application.
* `backend/`: The FastAPI backend serving ML models and complex queries.
* `database/`: SQL scripts for setting up Supabase schemas and RLS.

## Setup Instructions

### 1. Database (Supabase)
1. Create a new project on [Supabase](https://supabase.com).
2. Go to the SQL Editor in your Supabase dashboard.
3. Run the scripts in the `database/` folder in this order:
   - `01_schema.sql` (Creates all tables)
   - `02_rls.sql` (Secures tables with Row Level Security)
   - `03_seed.sql` (Creates triggers for user profile generation)

### 2. Backend (FastAPI + ML)
1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # On Windows:
   .\venv\Scripts\activate
   # On Mac/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Generate mock ML data and train models:
   ```bash
   python ml/generate_data.py
   python ml/train_models.py
   ```
5. Run the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```
   The backend will be available at `http://localhost:8000`. 
   *Check `http://localhost:8000/docs` for the Swagger API documentation.*

### 3. Frontend (React)
1. Navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables (create a `.env` file in `frontend/`):
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`.

## Roles & Dashboards
You can test the platform by creating different users and selecting roles during Signup. Each role routes to its dedicated dashboard:
* **Donor**: Track donations, view nearby requests, manage profile.
* **Hospital**: Create emergency blood requests and track fulfillment.
* **Blood Bank**: Manage inventory, incoming donations, and outgoing transfers.
* **Admin**: View system analytics and ML demand predictions.

## Machine Learning Integration
* **Demand Prediction**: A Random Forest Regressor trained on historical mock data predicts blood demand based on month, day of week, weather, and festivals.
* **Donor Recommendation**: AI suggests the best donors based on location (latitude/longitude distance calculation), blood type compatibility, and availability score.
