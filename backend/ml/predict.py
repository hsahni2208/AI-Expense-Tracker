import os
import sys
import pickle

# Force the script to look in its own directory for the .pkl file
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
model_path = os.path.join(BASE_DIR, "expense_model.pkl")

def get_prediction():
    try:
        # 1. Check if description was passed from Node.js
        if len(sys.argv) < 2:
            return "Other"

        description = " ".join(sys.argv[1:])


        # 2. Check if model file actually exists
        if not os.path.exists(model_path):
            return "Other"

        # 3. Load and predict
        with open(model_path, "rb") as f:
            model = pickle.load(f)
        
        prediction = model.predict([description])[0]
        return prediction

    except Exception:
        # If any error occurs, return a default category
        return "Other"

if __name__ == "__main__":
    print(get_prediction())