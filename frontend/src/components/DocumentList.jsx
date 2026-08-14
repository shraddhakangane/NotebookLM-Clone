import {
  FileText,
  Trash2,
} from "lucide-react";

function DocumentList({
  documents,
  removeDocument,
  setSelectedDocument,
  selectedDocument,
}) {
  if (!documents.length) {
    return (
      <div className="rounded-3xl border border-purple-500/10 bg-[#111827] p-6 text-center">
        <FileText
          className="mx-auto text-purple-400"
          size={38}
        />

        <p className="mt-3 text-xs text-gray-500">
          No documents uploaded
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {documents.map((doc, index) => {
        const selected =
          selectedDocument?.name === doc.name;

        return (
          <div
            key={`${doc.name}-${index}`}
            onClick={() =>
              setSelectedDocument(doc)
            }
            className={`group cursor-pointer rounded-2xl border p-3 transition ${
              selected
                ? "border-purple-500 bg-purple-500/10 shadow-[0_0_20px_rgba(168,85,247,0.2)]"
                : "border-gray-800 bg-[#111827] hover:border-purple-500/50"
            }`}
          >
            <div className="flex items-start gap-3">

              <div
                className={`shrink-0 rounded-xl p-2 ${
                  selected
                    ? "bg-purple-500/20"
                    : "bg-purple-500/10"
                }`}
              >
                <FileText
                  size={18}
                  className="text-purple-400"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="break-words text-sm font-semibold text-white">
                  {doc.name}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {doc.size
                    ? `${(doc.size / 1024).toFixed(1)} KB`
                    : "Stored document"}
                </p>

                <p className="text-xs text-gray-600">
                  {doc.time || "Available"}
                </p>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeDocument(index);
                }}
                className="shrink-0 rounded-lg p-2 text-gray-600 transition hover:bg-red-500/10 hover:text-red-400"
              >
                <Trash2 size={16} />
              </button>

            </div>
          </div>
        );
      })}
    </div>
  );
}

export default DocumentList;