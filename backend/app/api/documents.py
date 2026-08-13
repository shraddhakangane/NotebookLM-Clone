from fastapi import APIRouter

from app.services.chroma_service import (
    delete_document,
    clear_database,
    collection,
)

router = APIRouter()


@router.get("/")
def get_documents():
    data = collection.get()

    sources = set()

    for metadata in data["metadatas"]:
        if metadata:
            sources.add(metadata["source"])

    return sorted(list(sources))


@router.delete("/{filename}")
def delete_pdf(filename: str):
    delete_document(filename)

    return {
        "success": True,
        "message": f"{filename} deleted successfully."
    }


@router.delete("/")
def delete_all():
    clear_database()

    return {
        "success": True,
        "message": "Database cleared."
    }