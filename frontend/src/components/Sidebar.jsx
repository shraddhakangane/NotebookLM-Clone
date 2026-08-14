import { useDropzone } from "react-dropzone";
import {
  Sparkles,
  Upload,
  FileText,
} from "lucide-react";

import DocumentList from "./DocumentList";

function Sidebar({
  handleUpload,
  documents,
  removeDocument,
  setSelectedDocument,
  selectedDocument,
}) {
  const onDrop = (acceptedFiles) => {
    if (!acceptedFiles || acceptedFiles.length === 0) {
      return;
    }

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
    <aside className="flex h-full w-80 shrink-0 flex-col overflow-y-auto border-r border-purple-500/20 bg-[#09090B] p-6">

      {/* Logo */}
      <div className="mb-10 shrink-0">
        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-purple-500/20 p-2">
            <Sparkles
              className="text-purple-400"
              size={26}
            />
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

      {/* Upload Area */}
      <div
        {...getRootProps()}
        className={`shrink-0 rounded-3xl border p-6 transition-all duration-300 ${
          isDragActive
            ? "border-purple-500 bg-purple-500/10 shadow-[0_0_30px_rgba(168,85,247,0.2)]"
            : "border-gray-800 bg-[#111827] hover:border-purple-500/50"
        }`}
      >

        <input {...getInputProps()} />

        <button
          type="button"
          onClick={open}
          className="flex w-full items-center justify-center gap-3 rounded-2xl bg-purple-600 px-5 py-4 font-semibold text-white transition-all duration-300 hover:bg-purple-500 hover:shadow-[0_0_25px_rgba(168,85,247,0.4)]"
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

      {/* Documents */}
      <div className="mt-10 min-h-0">

        <div className="mb-5 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <FileText
              className="text-purple-400"
              size={20}
            />

            <h2 className="font-semibold text-gray-300">
              DOCUMENTS
            </h2>
          </div>

          <span className="rounded-full bg-purple-500/10 px-3 py-1 text-xs text-purple-300">
            {documents.length}
          </span>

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