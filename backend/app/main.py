from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.upload import router as upload_router
from app.api.chat import router as chat_router
from app.api.documents import router as document_router
from app.api import viewer
from app.api import summary


app = FastAPI(
    title="NotebookLM Clone API"
)


# --------------------------------------------------
# CORS
# --------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# --------------------------------------------------
# Upload
# --------------------------------------------------

app.include_router(
    upload_router,
    prefix="/upload",
    tags=["Upload"],
)


# --------------------------------------------------
# Chat
# --------------------------------------------------

app.include_router(
    chat_router,
    prefix="/chat",
    tags=["Chat"],
)


# --------------------------------------------------
# Documents
# --------------------------------------------------

app.include_router(
    document_router,
    prefix="/documents",
    tags=["Documents"],
)


# --------------------------------------------------
# PDF Viewer
# --------------------------------------------------

app.include_router(
    viewer.router,
    prefix="/viewer",
    tags=["Viewer"],
)


# --------------------------------------------------
# Summary
# --------------------------------------------------

app.include_router(
    summary.router,
    prefix="/summary",
    tags=["Summary"],
)


# --------------------------------------------------
# Root
# --------------------------------------------------

@app.get("/")
def root():
    return {
        "message": "NotebookLM Backend Running"
    }