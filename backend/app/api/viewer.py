from pathlib import Path

from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse

router = APIRouter()

# Always locate the backend folder correctly
BACKEND_DIR = Path(__file__).resolve().parents[2]
UPLOAD_DIR = BACKEND_DIR / "uploads"


@router.get("/{filename}")
def get_pdf(filename: str):
    file_path = UPLOAD_DIR / filename

    print("=" * 60)
    print("PDF VIEWER REQUEST")
    print("Filename:", filename)
    print("Looking at:", file_path)
    print("Exists:", file_path.exists())
    print("=" * 60)

    if not file_path.exists():
        raise HTTPException(
            status_code=404,
            detail=f"PDF not found: {filename}",
        )

    return FileResponse(
        path=str(file_path),
        media_type="application/pdf",
        headers={
            "Content-Disposition": f'inline; filename="{filename}"'
        },
    )