import tiktoken
from handlers.map_reduce import MapReduce
from handlers.classification import classification


def count_tokens(text):
    tokenizer = tiktoken.encoding_for_model('gpt-4o')
    return len(tokenizer.encode(text))

def execute_classification_handler(json_data, MAX_TOKEN_LIMIT, SENTENCE_OVERLAP, OUTPUT_LIMIT_I, OUTPUT_LIMIT_F):
    
    #    extracting the pages of the document....
    doc_pages = json_data["pages"]
    context = ""
    for page in doc_pages:
        context += f"*** Page Number: {page["page_number"]} ***\n" + f"{page["page_content"]}\n\n"
    
    token_count = count_token(context)
    
    if token_count > MAX_TOKEN_LIMIT:
        map_reduce_obj = MapReduce(MAX_TOKEN_LIMIT, OVERLAPPING_COUNT, OUTPUT_LIMIT_I, OUTPUT_LIMIT_F)
        response = map_reduce_obj.map_reduce_summary(context=context)     
        json_data["summarization"] = response
        context = response 
    else:
        json_data["summarization"] = ""
    
    classification_output = classification(context)
    
    return classification_output

    
    



    