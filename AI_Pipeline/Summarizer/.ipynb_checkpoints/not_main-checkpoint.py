import json
from handlers.map_reduce_handler import execute_map_reduce
from constants.constants import MAX_TOKEN_LIMIT, SENTENCE_OVERLAP, OUTPUT_LIMIT_I, OUTPUT_LIMIT_F

def summarizer(json_data):
    
    # with open("input_data.json", "r") as file:
    #     json_data = json.load(file)
    
    response = execute_map_reduce(json_data, MAX_TOKEN_LIMIT, SENTENCE_OVERLAP, OUTPUT_LIMIT_I, OUTPUT_LIMIT_F)
    json_data["summarization"] = response   # adding new <key: value> pair
    
    # with open("output_data.json", "w") as file:
    #     json.dump(json_data, file)

    return json_data
# def main():
    
#     with open("input_data.json", "r") as file:
#         json_data = json.load(file)
    
#     response = execute_map_reduce(json_data, MAX_TOKEN_LIMIT, SENTENCE_OVERLAP, OUTPUT_LIMIT_I, OUTPUT_LIMIT_F)
#     json_data["summarization"] = response   # adding new <key: value> pair
    
#     with open("output_data.json", "w") as file:
#         json.dump(json_data, file)


# if __name__ == "__main__":
#   main()