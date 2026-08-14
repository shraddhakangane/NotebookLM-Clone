import os
from dotenv import load_dotenv
from google import genai

# Load environment variables
load_dotenv()

# Check if API key is loaded
api_key = os.getenv("GOOGLE_API_KEY")

print("=" * 50)
print("Gemini Service Starting...")
print("GOOGLE_API_KEY loaded:", bool(api_key))

if api_key:
    print("API Key Preview:", api_key[:10] + "...")
else:
    print("ERROR: GOOGLE_API_KEY not found!")
print("=" * 50)

# Create Gemini client
client = genai.Client(api_key=api_key)


def ask_gemini(context: str, question: str):
    """
    Sends the context and question to Gemini and returns the answer.
    """

    prompt = f"""
You are an expert AI Research Assistant.

Your task is to answer the user's question ONLY using the provided context.

Rules:
- If the answer exists in the context, answer completely.
- Explain in your own words.
- Do NOT say "the context says..."
- If appropriate, use bullet points.
- If the answer is not available in the context, reply exactly:

I couldn't find this information in the uploaded documents.

========================
CONTEXT
========================

{context}

========================
QUESTION
========================

{question}

========================
ANSWER
========================
"""

    try:
        response = client.models.generate_content(
            model="models/gemini-3.5-flash-lite",
        
            contents=prompt,
        )

        return response.text

    except Exception as e:
        print("\n" + "=" * 60)
        print("GEMINI ERROR")
        print(type(e).__name__)
        print(str(e))
        print("=" * 60 + "\n")
        raise
    def generate_answer(context: str, question: str):
       return ask_gemini(context, question)