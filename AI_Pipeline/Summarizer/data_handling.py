import fitz
import json
from tqdm.auto import tqdm

def text_formatter(text: str) -> str:
    cleaned_text = text.replace("\n", " ").strip() 
    return cleaned_text

def open_and_read_pdf(pdf_path: str) -> list[dict]:
    doc = fitz.open(pdf_path) 
    pages_and_texts = []
    for page_number, page in tqdm(enumerate(doc)):  
        text = page.get_text()  
        text = text_formatter(text)
        pages_and_texts.append({"page_number": page_number,
                                "page_char_count": len(text),
                                "page_word_count": len(text.split(" ")),
                                "page_sentence_count_raw": len(text.split(". ")),
                                "page_token_count": len(text) / 4, 
                                "page_content": text})

    output_dict = { 
      "doc_id": 12345,
      "doc_name": "legal_document.pdf",
      "metadata": {},
      "pages": pages_and_texts
    }
    return output_dict

pages_and_texts = open_and_read_pdf(pdf_path="/content/Coporate_Popcorn_Entertainment_Corporation_vs_The_City_Industrial_Development_on_1_September_2009.PDF")

with open("/content/Summarizer/input_data.json", "w") as file:
  json.dump(pages_and_texts, file)





