import json
import requests

with open("delete_input.json", "r") as file:
    json_data = json.load(file)

url = ""
response = requests.post(url, json = json_data)
try: 
    if response.status_code == 200:
        print(f"STATUS: {response.status_code} - {response.text}")
        json_data = response.json()
        with open("delete_output.json", "w") as file:
            json.dump(json_data, file, indent = 4)
        
    else:
        print(f"ERROR: {response.status_code} - {response.text}")   
        
except requests.exceptions.RequestException as e:
    print(f"Request failed: {e}")