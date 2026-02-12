import os
import sys
import pickle

# This line finds the EXACT folder where predict.py is located
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
# This joins that folder path with the model filename
model_path = os.path.join(BASE_DIR, "expense_model.pkl")

def get_prediction():
    try:
        if len(sys.argv) < 2:
            return "Other"

        description = sys.argv[1].strip()

        # IMPORTANT: This checks if the file actually exists in the cloud
        if not os.path.exists(model_path):
            return "Other"

        with open(model_path, "rb") as f:
            model = pickle.load(f)
        
        prediction = model.predict([description])[0]
        return prediction

    except Exception:
        return "Other"

if __name__ == "__main__":
    print(get_prediction())