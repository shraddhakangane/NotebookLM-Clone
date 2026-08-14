from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services.chroma_service import search_chunks
from app.services.gemini_service import ask_gemini


router = APIRouter()


class SummaryRequest(BaseModel):
    filename: str


@router.post("/")
def summarize_document(
    request: SummaryRequest
):
    try:
        results = search_chunks(
            request.filename,
            filename=request.filename,
            n_results=15,
        )

        documents = results.get(
            "documents",
            []
        )

        if not documents:
            raise HTTPException(
                status_code=404,
                detail="No content found for this document.",
            )

        # Chroma usually returns:
        # [["chunk1", "chunk2", ...]]
        if isinstance(documents[0], list):
            chunks = documents[0]
        else:
            chunks = documents

        chunks = [
            chunk
            for chunk in chunks
            if chunk
        ]

        if not chunks:
            raise HTTPException(
                status_code=404,
                detail="No readable content found.",
            )

        context = "\n\n".join(chunks)

        summary = ask_gemini(
            context,
            """
Provide a detailed but easy-to-understand
summary of this document.

Include:

1. Main topic
2. Important concepts
3. Key points
4. Important facts
5. Conclusions
6. Useful details for studying

Use headings and bullet points where appropriate.

Only use information contained in the
provided document.
""",
        )

        return {
            "summary": summary,
        }

    except HTTPException:
        raise

    except Exception as error:
        print("=" * 60)
        print("SUMMARY ERROR")
        print(type(error).__name__)
        print(str(error))
        print("=" * 60)

        raise HTTPException(
            status_code=500,
            detail="Failed to generate document summary.",
        )