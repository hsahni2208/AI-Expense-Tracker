import pandas as pd
import pickle
import os
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline

# This finds the EXACT folder this script lives in
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
csv_path = os.path.join(BASE_DIR, "expense_dataset.csv")
model_output_path = os.path.join(BASE_DIR, "expense_model.pkl")

# Load dataset using the absolute path
data = pd.read_csv(csv_path)

X = data["description"]
y = data["category"]

# Create ML pipeline
model = Pipeline([
    ("tfidf", TfidfVectorizer(lowercase=True, stop_words="english", ngram_range=(1, 2))),
    ("classifier", MultinomialNB())
])

model.fit(X, y)

# Save model using the absolute path
with open(model_output_path, "wb") as f:
    pickle.dump(model, f)

print(f"✅ Model trained and saved at: {model_output_path}")