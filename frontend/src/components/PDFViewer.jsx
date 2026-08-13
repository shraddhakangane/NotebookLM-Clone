import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  FileText,
} from "lucide-react";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

function PDFViewer({ selectedDocument }) {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setPageNumber(1);
  };

  return (
    <section className="hidden w-[30%] border-r border-purple-500/10 bg-[#0B0B0E] xl:flex xl:flex-col">
      <div className="border-b border-purple-500/10 bg-[#111827] px-6 py-5">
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
      </div>

      <div className="flex flex-1 flex-col overflow-hidden p-6">
        {!selectedDocument ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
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
          <>
            <div className="mb-5 rounded-3xl border border-purple-500/20 bg-[#111827] p-5">
              <h3 className="truncate font-semibold text-white">
                {selectedDocument.name}
              </h3>

              <p className="mt-2 text-sm text-gray-400">
                Page {pageNumber}
                {numPages ? ` of ${numPages}` : ""}
              </p>
            </div>

            <div className="flex-1 overflow-y-auto rounded-3xl border border-purple-500/10 bg-[#111827] p-3">
              {selectedDocument.url ? (
                <Document
                  file={selectedDocument.url}
                  onLoadSuccess={onDocumentLoadSuccess}
                >
                  <Page
                    pageNumber={pageNumber}
                    width={350}
                  />
                </Document>
              ) : (
                <div className="flex h-full items-center justify-center text-center text-gray-400">
                  Preview unavailable.
                </div>
              )}
            </div>

            <div className="mt-5 flex items-center justify-center gap-4">
              <button
                disabled={pageNumber <= 1}
                onClick={() =>
                  setPageNumber(pageNumber - 1)
                }
                className="rounded-xl bg-[#111827] p-3"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                disabled={pageNumber >= numPages}
                onClick={() =>
                  setPageNumber(pageNumber + 1)
                }
                className="rounded-xl bg-[#111827] p-3"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default PDFViewer;