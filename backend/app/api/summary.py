from fastapi import APIRouter
from pydantic import BaseModel

from app.services.chroma_service import search_chunks
from app.services.gemini_service import ask_gemini

router = APIRouter()


class SummaryRequest(BaseModel):
    filename: str


@router.post("/")
def summarize_document(request: SummaryRequest):
    results = search_chunks(
        request.filename,
        filename=request.filename,
        n_results=15,
    )

    context = "\n\n".join(
        results["documents"][0]
    )

    summary = ask_gemini(
        context,
        "Provide a detailed summary of this document."
    )

    return {
        "summary": summary,
    }