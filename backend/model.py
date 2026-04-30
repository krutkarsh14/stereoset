import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification

# You can swap this with your specific fine-tuned Indic-Bias model repository ID on Hugging Face
# OR provide the absolute/relative path to your local trained model folder containing 'config.json' and model weights.
# Example: MODEL_ID = "./my_trained_indic_model" or "C:/models/indic_bias_model"
MODEL_ID = "./my_trained_model/my_trained_model"

print(f"Loading model {MODEL_ID}...")
tokenizer = AutoTokenizer.from_pretrained(MODEL_ID)
model = AutoModelForSequenceClassification.from_pretrained(MODEL_ID)
print("Model loaded successfully.")

def predict_bias(text: str):
    inputs = tokenizer(text, return_tensors="pt", truncation=True, max_length=512)
    with torch.no_grad():
        outputs = model(**inputs)
        
    logits = outputs.logits
    probabilities = torch.nn.functional.softmax(logits, dim=-1)
    
    # Assuming standard classification logic: 0 = Unbiased, 1 = Biased
    # Note: Adjust if your specific model uses different label mapping.
    predicted_class_id = torch.argmax(probabilities, dim=-1).item()
    confidence = probabilities[0][predicted_class_id].item()
    
    # Adjust according to model's label dictionary if needed
    label = "Biased" if predicted_class_id == 1 else "Unbiased"
    
    return {
        "label": label,
        "confidence": round(confidence * 100, 2)
    }
