from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from model import predict_bias

app = FastAPI(title="Indic Bias Detector API")

# Configure CORS to allow requests from the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Replace with actual frontend URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TextRequest(BaseModel):
    text: str

@app.post("/predict")
def predict(request: TextRequest):
    # Run the prediction pipeline
    result = predict_bias(request.text)
    return result

@app.get("/")
def read_root():
    return {"message": "Welcome to the Indic Bias Detector API"}
