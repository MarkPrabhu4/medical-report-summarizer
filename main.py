# main.py
from fastapi import FastAPI, UploadFile, File
from extractor import extract_text_from_pdf
from summarizer import summarize_text

app = FastAPI()

@app.get("/")
def root():
    return {"message": "Medical Summarizer API is running 🚀"}

@app.post("/summarize/")
async def summarize_report(file: UploadFile = File(...)):
    contents = await file.read()
    text = extract_text_from_pdf(contents)
    summary = summarize_text(text)
    return {"summary": summary}
