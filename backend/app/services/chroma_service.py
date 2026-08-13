import chromadb

from app.services.embedding_service import get_embedding

client = chromadb.PersistentClient(path="chroma_db")

collection = client.get_or_create_collection(
    name="documents"
)


def add_chunks(chunks, filename):
    ids = []
    documents = []
    embeddings = []
    metadatas = []

    for i, chunk in enumerate(chunks):
        ids.append(f"{filename}_{i}")
        documents.append(chunk)
        embeddings.append(get_embedding(chunk))
        metadatas.append(
            {
                "source": filename,
                "chunk": i,
            }
        )

    collection.add(
        ids=ids,
        documents=documents,
        embeddings=embeddings,
        metadatas=metadatas,
    )


def search_chunks(query, filename=None, n_results=5):
    query_embedding = get_embedding(query)

    if filename:
        return collection.query(
            query_embeddings=[query_embedding],
            n_results=n_results,
            where={
                "source": filename,
            },
        )

    return collection.query(
        query_embeddings=[query_embedding],
        n_results=n_results,
    )


def delete_document(filename):
    collection.delete(
        where={
            "source": filename,
        }
    )


def clear_database():
    ids = collection.get()["ids"]

    if ids:
        collection.delete(ids=ids)