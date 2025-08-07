from transformers import pipeline

summarizer_pipeline = pipeline("summarization", model="facebook/bart-large-cnn")

def summarize_text(text):
    # Limit input length for demo purposes
    text = text.strip().replace("\n", " ")
    if len(text) > 1024:
        text = text[:1024]

    result = summarizer_pipeline(text, max_length=130, min_length=30, do_sample=False)
    return result[0]["summary_text"]
