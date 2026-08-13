import { FileText, Trash2 } from "lucide-react";

function DocumentList({
  documents,
  removeDocument,
  setSelectedDocument,
  selectedDocument,
}) {
  if (documents.length === 0) {
    return (
      <div className="mt-10 rounded-3xl border border-purple-500/10 bg-[#111827] p-8 text-center">
        <FileText
          className="mx-auto text-purple-400"
          size={42}
        />

        <p className="mt-4 text-sm text-gray-400">
          No documents uploaded
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {documents.map((doc, index) => {
        const isSelected =
          selectedDocument?.name === doc.name;

        return (
          <div
            key={index}
            onClick={() => setSelectedDocument(doc)}
            className={`group cursor-pointer rounded-3xl p-4 transition-all duration-300 ${
              isSelected
                ? "border border-purple-500 bg-purple-500/10 shadow-[0_0_25px_rgba(168,85,247,0.3)]"
                : "border border-gray-800 bg-[#111827] hover:border-purple-500 hover:shadow-[0_0_25px_rgba(168,85,247,0.2)]"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex gap-4">
                <div className="rounded-2xl bg-purple-500/20 p-3">
                  <FileText
                    size={20}
                    className="text-purple-400"
                  />
                </div>

                <div>
                  <h3 className="max-w-[150px] break-words text-sm font-semibold text-white">
                    {doc.name}
                  </h3>

                  <p className="mt-2 text-xs text-gray-400">
                    {doc.size
                      ? `${(doc.size / 1024).toFixed(
                          1
                        )} KB`
                      : "Stored document"}
                  </p>

                  <p className="text-xs text-gray-500">
                    {doc.time || "Available"}
                  </p>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeDocument(index);
                }}
                className="rounded-xl p-2 text-gray-500 transition-all duration-300 hover:bg-red-500/10 hover:text-red-400"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default DocumentList;