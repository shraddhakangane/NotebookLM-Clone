import { useDropzone } from "react-dropzone";
import { Sparkles, Upload, FileText } from "lucide-react";

import DocumentList from "./DocumentList";

function Sidebar({
  handleUpload,
  documents,
  removeDocument,
  setSelectedDocument,
  selectedDocument,
}) {
  const onDrop = (acceptedFiles) => {
    if (acceptedFiles.length === 0) return;

    handleUpload({
      target: {
        files: acceptedFiles,
      },
    });
  };

  const {
    getRootProps,
    getInputProps,
    isDragActive,
    open,
  } = useDropzone({
    onDrop,
    multiple: true,
    noClick: true,
    accept: {
      "application/pdf": [".pdf"],
    },
  });

  return (
    <aside className="w-80 min-h-screen bg-[#09090B] border-r border-purple-500/20 p-6">
      <div className="mb-10">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-purple-500/20 p-2">
            <Sparkles className="text-purple-400" size={24} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-white">
              ECLIPSE
            </h1>

            <p className="text-sm text-gray-400">
              Research. Reason. Remember.
            </p>
          </div>
        </div>
      </div>

      <div
        {...getRootProps()}
        className={`rounded-3xl border p-6 transition-all duration-300 ${
          isDragActive
            ? "border-purple-500 bg-purple-500/10"
            : "border-gray-800 bg-[#111827]"
        }`}
      >
        <input {...getInputProps()} />

        <button
          onClick={open}
          className="flex w-full items-center justify-center gap-3 rounded-2xl bg-purple-600 px-5 py-4 font-semibold transition hover:bg-purple-500"
        >
          <Upload size={20} />
          Upload PDFs
        </button>

        <p className="mt-4 text-center text-sm text-gray-400">
          {isDragActive
            ? "Drop your documents here"
            : "Drag and drop your PDFs"}
        </p>
      </div>

      <div className="mt-10">
        <div className="mb-5 flex items-center gap-3">
          <FileText
            className="text-purple-400"
            size={18}
          />

          <h2 className="font-semibold text-gray-300">
            DOCUMENTS
          </h2>
        </div>

        <DocumentList
          documents={documents}
          removeDocument={removeDocument}
          setSelectedDocument={setSelectedDocument}
          selectedDocument={selectedDocument}
        />
      </div>
    </aside>
  );
}

export default Sidebar;