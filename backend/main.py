from fastapi import FastAPI, File, UploadFile
from fastapi.responses import JSONResponse
from extractor import extract_text_from_pdf

from summarizer import summarize_text
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()


@app.get("/")
def read_root():
    return {"message": "🚀 Medical Report Summarizer is running!"}

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/summarize/")
async def summarize_file(file: UploadFile = File(...)):
    if not file.filename.endswith(".pdf"):
        return JSONResponse(status_code=400, content={"error": "Please upload a PDF file."})

    try:
        file_bytes = await file.read()
        extracted_text = extract_text_from_pdf(file_bytes)

        if not extracted_text.strip():
            return JSONResponse(status_code=400, content={"error": "No text found in PDF."})

        summary = summarize_text(extracted_text)
        return {"summary": summary}

    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})
