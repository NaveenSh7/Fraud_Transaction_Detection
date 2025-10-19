from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.metrics import classification_report, confusion_matrix, roc_auc_score, accuracy_score, f1_score
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.svm import SVC
import pandas as pd
import matplotlib.pyplot as plt
from xgboost import XGBClassifier

# Load data
data = pd.read_csv('bank_transactions.csv')

# Drop identifier column
if 'Transaction_ID' in data.columns:
    data = data.drop('Transaction_ID', axis=1)

# Encode categorical columns
categorical_cols = ['Transaction_Type', 'Device_Type', 'Location', 'Card_Type', 'Authentication_Method']
for col in categorical_cols:
    data[col] = LabelEncoder().fit_transform(data[col])

# Split features & target
X = data.drop('Fraud_Label', axis=1)
y = data['Fraud_Label']

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=42, stratify=y
)

# Standardize features
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# Define models
models = {
    "Logistic Regression": LogisticRegression(max_iter=1000),
    "Decision Tree": DecisionTreeClassifier(),
    "Random Forest": RandomForestClassifier(),
        "XGBoost": XGBClassifier(use_label_encoder=False, eval_metric="logloss"),

    "SVM": SVC(probability=True),
}

# Store results
results = []

for name, model in models.items():
    model.fit(X_train, y_train)
    y_pred = model.predict(X_test)
    y_prob = model.predict_proba(X_test)[:, 1]

    acc = accuracy_score(y_test, y_pred)
    f1 = f1_score(y_test, y_pred)
    auc = roc_auc_score(y_test, y_prob)

    results.append({
        "Model": name,
        "Accuracy": acc,
        "F1-Score": f1,
        "ROC AUC": auc
    })
    print(f"\n=== {name} ===")
    print("Accuracy:", round(acc, 4))
    print("F1-Score:", round(f1, 4))
    print("ROC AUC:", round(auc, 4))
    print(classification_report(y_test, y_pred))

# Convert to DataFrame
df_results = pd.DataFrame(results)

# --- Visualization ---
plt.figure(figsize=(9, 5))
df_results.plot(
    x="Model",
    y=["Accuracy", "F1-Score", "ROC AUC"],
    kind="bar",
    rot=0,
    figsize=(9, 5),
    color=["#007bff", "#ff7f0e", "#2ca02c"]
)
plt.title("Model Performance Comparison", fontsize=14, fontweight='bold')
plt.ylabel("Score")
plt.ylim(0, 1)
plt.grid(axis="y", linestyle="--", alpha=0.7)
plt.legend(loc="lower right")
plt.tight_layout()
plt.show()
