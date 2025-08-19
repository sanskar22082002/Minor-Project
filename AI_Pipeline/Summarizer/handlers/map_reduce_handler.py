from handlers.map_reduce import MapReduce

def execute_map_reduce(json_data, MAX_TOKEN_LIMIT, SENTENCE_OVERLAP, OUTPUT_LIMIT_I, OUTPUT_LIMIT_F):
    
    #    extracting the pages of the document....
    doc_pages = json_data["pages"]
    context = ""
    for page in doc_pages:
        context += f"*** Page Number: {page['page_number']} ***\n" + f"{page['page_content']}\n\n"
    
    
    map_reduce_obj = MapReduce(MAX_TOKEN_LIMIT, SENTENCE_OVERLAP, OUTPUT_LIMIT_I, OUTPUT_LIMIT_F)
    response = map_reduce_obj.map_reduce_summary(context=context)
    return response

    
    



    