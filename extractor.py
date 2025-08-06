# extractor.py
import fitz  # PyMuPDF

def extract_text_from_pdf(file_bytes):
    doc = fitz.open("pdf", file_bytes)
    text = ""
    for page in doc:
        text += page.get_text()
    return text
