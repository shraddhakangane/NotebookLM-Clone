import {
  Eye,
  FileText,
  ExternalLink,
  RotateCw,
} from "lucide-react";

function PDFViewer({ selectedDocument }) {
  const pdfUrl = selectedDocument?.url
    ? selectedDocument.url
    : null;

  const openPDF = () => {
    if (pdfUrl) {
      window.open(pdfUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section className="hidden w-[30%] min-w-[360px] border-r border-purple-500/10 bg-[#0B0B0E] xl:flex xl:flex-col">
      
      {/* Header */}
      <div className="flex-shrink-0 border-b border-purple-500/10 bg-[#111827] px-6 py-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Eye className="text-purple-400" size={20} />

            <div>
              <h2 className="font-semibold text-white">
                Document Viewer
              </h2>

              <p className="text-sm text-gray-400">
                Preview the selected file
              </p>
            </div>
          </div>

          {selectedDocument && (
            <button
              onClick={openPDF}
              title="Open PDF in new tab"
              className="rounded-xl bg-purple-500/10 p-2 text-purple-400 transition hover:bg-purple-500/20"
            >
              <ExternalLink size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Viewer */}
      <div className="min-h-0 flex-1 overflow-hidden p-4">
        {!selectedDocument ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <div className="rounded-full bg-purple-500/10 p-8">
              <FileText
                size={42}
                className="text-purple-400"
              />
            </div>

            <h2 className="mt-8 text-2xl font-bold text-white">
              No document selected
            </h2>

            <p className="mt-4 max-w-xs text-gray-400">
              Select a PDF from the sidebar.
            </p>
          </div>
        ) : (
          <div className="flex h-full min-h-0 flex-col">
            
            {/* File information */}
            <div className="mb-4 flex-shrink-0 rounded-2xl border border-purple-500/20 bg-[#111827] p-4">
              <h3 className="truncate font-semibold text-white">
                {selectedDocument.name}
              </h3>

              <p className="mt-1 text-xs text-gray-400">
                PDF Document
              </p>
            </div>

            {/* Native browser PDF viewer */}
            <div className="min-h-0 flex-1 overflow-hidden rounded-2xl border border-purple-500/20 bg-[#1a1a1d]">
              {pdfUrl ? (
                <iframe
                  key={pdfUrl}
                  src={pdfUrl}
                  title={selectedDocument.name}
                  className="h-full w-full border-0"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-center text-gray-400">
                  <div>
                    <FileText
                      size={48}
                      className="mx-auto mb-4 text-purple-400"
                    />

                    <p>PDF preview unavailable.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom controls */}
            <div className="mt-3 flex flex-shrink-0 items-center justify-between">
              <p className="text-xs text-gray-500">
                Use the browser PDF controls to zoom and navigate pages.
              </p>

              <button
                onClick={() => {
                  const iframe = document.querySelector(
                    `iframe[title="${CSS.escape(
                      selectedDocument.name
                    )}"]`
                  );

                  if (iframe) {
                    iframe.src = iframe.src;
                  }
                }}
                className="flex items-center gap-2 rounded-xl bg-[#111827] px-3 py-2 text-sm text-gray-300 transition hover:bg-purple-500/10 hover:text-purple-400"
              >
                <RotateCw size={15} />
                Reload
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default PDFViewer;