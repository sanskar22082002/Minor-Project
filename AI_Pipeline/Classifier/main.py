import json
from handlers.classification_handler import execute_classification_handler
from constants.constants import MAX_TOKEN_LIMIT, SENTENCE_OVERLAP, OUTPUT_LIMIT_I, OUTPUT_LIMIT_F

def main():
    
    with open("input_data.json", "r") as file:
        json_data = json.load(file)
    
    response = execute_classification_handler(json_data, MAX_TOKEN_LIMIT, SENTENCE_OVERLAP, OUTPUT_LIMIT_I, OUTPUT_LIMIT_F)
    json_data["classification"] = response   # adding new <key: value> pair
    
    with open("output_data.json", "w") as file:
        json.dump(json_data, file)

if name == "__main__":
    main()