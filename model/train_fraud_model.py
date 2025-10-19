import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.ensemble import RandomForestClassifier
from sklearn.calibration import CalibratedClassifierCV
from sklearn.metrics import classification_report, confusion_matrix, roc_auc_score
import joblib

# Load dataset
data = pd.read_csv('bank_transactions.csv')

# Encode categorical columns
categorical_cols = ['Transaction_Type', 'Device_Type', 'Location', 
                    'Card_Type', 'Authentication_Method']
for col in categorical_cols:
    le = LabelEncoder()
    data[col] = le.fit_transform(data[col])

# Features & target
X = data.drop(['Transaction_ID', 'Fraud_Label'], axis=1)
y = data['Fraud_Label']

# Add ratio / anomaly features
X['Amount_to_Balance_Ratio'] = X['Transaction_Amount'] / (X['Account_Balance'] + 1e-5)
X['Amount_to_7d_Avg_Ratio'] = X['Transaction_Amount'] / (X['Avg_Transaction_Amount_7d'] + 1e-5)

# Log-transform Failed Transactions to reduce over-sensitivity
X['Failed_Transaction_Log'] = np.log1p(X['Failed_Transaction_Count_7d'])
X['Failed_Transaction_Ratio'] = X['Failed_Transaction_Count_7d'] / (X['Daily_Transaction_Count'] + 1e-5)

# Drop raw Failed_Transaction_Count_7d from numeric if using log
numeric_cols = ['Transaction_Amount', 'Account_Balance', 'Daily_Transaction_Count',
                'Avg_Transaction_Amount_7d', 'Card_Age', 
                'Amount_to_Balance_Ratio', 'Amount_to_7d_Avg_Ratio',
                'Failed_Transaction_Log', 'Failed_Transaction_Ratio']

scaler = StandardScaler()
X[numeric_cols] = scaler.fit_transform(X[numeric_cols])

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# Train Random Forest
clf = RandomForestClassifier(n_estimators=200, random_state=42, class_weight='balanced')
clf.fit(X_train, y_train)

# Calibrate for realistic probabilities
calibrated_clf = CalibratedClassifierCV(clf, cv=5, method='isotonic')
calibrated_clf.fit(X_train, y_train)

# Evaluate
y_pred = calibrated_clf.predict(X_test)
y_prob = calibrated_clf.predict_proba(X_test)[:, 1]
print("Confusion Matrix:\n", confusion_matrix(y_test, y_pred))
print("\nClassification Report:\n", classification_report(y_test, y_pred))
print("ROC-AUC Score:", roc_auc_score(y_test, y_prob))

# Save model and scaler
joblib.dump(calibrated_clf, "rf_fraud_model_calibrated.pkl")
joblib.dump(scaler, "scaler.pkl")
print("Calibrated model and scaler saved!")
