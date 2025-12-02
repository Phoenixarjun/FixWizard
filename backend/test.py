import os
from openai import OpenAI

# Using the provided API key
api_key = "sk-proj-B04o6xVSEnRRLxHbt2qC-ipb1LITdckQbINITm6136rDJew2NFYRwAd3BshmjVJ2icr5LQsgaGT3BIbkFJ9rwgQ55CBiri700iUEq94iJFZPJhQWEfnhpo1pCm5Fn86JDbnELQXccXqAPkaufp4tfhti_TUA"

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
