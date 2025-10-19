from fastapi import FastAPI
from pydantic import BaseModel
import pandas as pd
import numpy as np
import joblib
from fastapi.middleware.cors import CORSMiddleware

# Load model and scaler
model = joblib.load("../model/rf_fraud_model_calibrated.pkl")
scaler = joblib.load("../model/scaler.pkl")

app = FastAPI(title="Fraud Detection API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Input schema
class Transaction(BaseModel):
    Transaction_Amount: float
    Transaction_Type: str
    Account_Balance: float
    Device_Type: str
    Location: str
    IP_Address_Flag: int
    Daily_Transaction_Count: int
    Avg_Transaction_Amount_7d: float
    Failed_Transaction_Count_7d: int
    Card_Type: str
    Card_Age: int
    Authentication_Method: str

@app.post("/predict")
def predict_fraud(txn: Transaction):
    df = pd.DataFrame([txn.dict()])

    # Encode categorical columns
    categorical_cols = ['Transaction_Type', 'Device_Type', 'Location', 
                        'Card_Type', 'Authentication_Method']
    for col in categorical_cols:
        df[col] = df[col].astype('category').cat.codes

    # Add ratio / anomaly features
    df['Amount_to_Balance_Ratio'] = df['Transaction_Amount'] / (df['Account_Balance'] + 1e-5)
    df['Amount_to_7d_Avg_Ratio'] = df['Transaction_Amount'] / (df['Avg_Transaction_Amount_7d'] + 1e-5)
    df['Failed_Transaction_Log'] = np.log1p(df['Failed_Transaction_Count_7d'])
    df['Failed_Transaction_Ratio'] = df['Failed_Transaction_Count_7d'] / (df['Daily_Transaction_Count'] + 1e-5)

    numeric_cols = ['Transaction_Amount', 'Account_Balance', 'Daily_Transaction_Count',
                    'Avg_Transaction_Amount_7d', 'Card_Age', 
                    'Amount_to_Balance_Ratio', 'Amount_to_7d_Avg_Ratio',
                    'Failed_Transaction_Log', 'Failed_Transaction_Ratio']

    df[numeric_cols] = scaler.transform(df[numeric_cols])

    # Predict probability
    prob = model.predict_proba(df)[:, 1][0]

    # Business rules: extreme failed transactions → 99%


    label = int(prob > 0.5)
    return {"Fraud_Probability": round(prob, 4), "Predicted_Label": label}
