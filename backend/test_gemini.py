import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GOOGLE_API_KEY")
)

print("Testing Gemini...")

response = client.models.generate_content(
    model="models/gemini-3.5-flash-lite",
    contents="Reply with only: Hello"
)

print(response.text)