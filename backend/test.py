import os
from openai import OpenAI

# Using the provided API key
api_key = "sk-proj-vwgzKQNHKBpgkvkHIRBzifTIdoI9Y4LHyF_mMntVmTgoCP5L3PUF3NWZHZ09vinsQxgV4BTfZpT3B1bkFJ_cI1-HIfjKQEaekz3yRaA57B0nmpr8oezFSfQEHIXFitnpyAnb4pXTAqwiv_g67EATC5QTyfsAl"

print(f"Testing OpenAI API with key: {api_key[:10]}...{api_key[-5:]}")

try:
    client = OpenAI(api_key=api_key)
    
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "user", "content": "Hello, are you working?"}
        ]
    )
    
    print("\nAPI Call Successful!")
    print(f"Response: {response.choices[0].message.content}")
    
except Exception as e:
    print("\nAPI Call Failed!")
    print(f"Error: {e}")
