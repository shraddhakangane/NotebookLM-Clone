from pathlib import Path
import shutil

from fastapi import APIRouter, UploadFile, File

from app.services.pdf_service import extract_text
from app.services.chunk_service import split_text
from app.services.chroma_service import add_chunks

router = APIRouter()

UPLOAD_FOLDER = Path(__file__).resolve().parent.parent.parent / "uploads"
UPLOAD_FOLDER.mkdir(exist_ok=True)


@router.post("/")
async def upload_pdf(files: list[UploadFile] = File(...)):
    uploaded = []

    for file in files:
        file_path = UPLOAD_FOLDER / file.filename

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        uploaded.append(file.filename)

        text = extract_text(str(file_path))
        chunks = split_text(text)
        add_chunks(chunks, file.filename)
        print("=" * 80)
        print(f"{file.filename}")
        print(f"Extracted {len(chunks)} chunks")
        print("=" * 80)

    return {
        "success": True,
        "files": uploaded,
    }