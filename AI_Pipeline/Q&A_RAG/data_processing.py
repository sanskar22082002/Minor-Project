import json
import fitz
import re
from tqdm.auto import tqdm

## Text-Extraction and Chunking from PDF..

pdf_path = "PDFs/Approval Letter_Ozempic.pdf"

def format_text(text: str) -> str:
    return text.replace('\n', ' ').strip()

def clean_string(input_string: str) -> str:
    cleaned_string = re.sub(r'\s+', ' ', input_string)
    return cleaned_string.replace('\n', ' ').strip()

def open_and_read_pdf(pdf_path: str) -> str:

    doc = fitz.open(pdf_path)
    pages_and_texts = []
    for page_number, page in tqdm(enumerate(doc)):
        text = page.get_text()
        text = clean_string(text)
        new_dict = {'page_number': page_number + 1,
                'page_char_count': len(text),
                'page_token_count': len(text) / 4,
                'page_word_count': len(text.split(' ')),
                'page_sentence_count_raw': len(text.split('\n')),
                'text': text}
        pages_and_texts += [new_dict]
    return pages_and_texts

pages_and_texts = open_and_read_pdf(pdf_path)

json_data = {
    "doc_id": 12345,
    "doc_name": "legal_document.pdf",
    "metadata": {},
    "pages": pages_and_texts
}

with open("ingest_input.json", "w") as file:
    json.dump(json_data, file, indent = 4)