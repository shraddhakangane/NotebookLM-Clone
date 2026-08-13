from fastapi import APIRouter
from pydantic import BaseModel

from app.services.chroma_service import search_chunks
from app.services.gemini_service import ask_gemini

router = APIRouter()


class ChatRequest(BaseModel):
    question: str
    filename: str | None = None


@router.post("/")
async def chat(request: ChatRequest):

    results = search_chunks(
        request.question,
        request.filename,
    )

    print("\nFULL CHROMA RESULT:")
    print(results)

    docs = results["documents"][0]

    print("\nNumber of retrieved docs:", len(docs))

    context = "\n\n".join(docs)

    print("\n")
    print("=" * 80)
    print("QUESTION")
    print(request.question)
    print("=" * 80)

    print("\nRETRIEVED DOCUMENTS\n")

    for i, doc in enumerate(docs):
        print(f"\n----- Chunk {i + 1} -----\n")
        print(doc)

    print("\n")
    print("=" * 80)

    answer = ask_gemini(
        context=context,
        question=request.question,
    )

    return {
        "answer": answer,
        "sources": results["metadatas"][0],
    }