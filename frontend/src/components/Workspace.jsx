import {
  BookOpen,
  Pencil,
  Sparkles,
  FileText,
} from "lucide-react";

function Workspace({
  selectedDocument,
  summary,
  summaryLoading,
  generateSummary,
}) {
  return (
    <aside className="flex h-full w-[24%] min-w-[300px] flex-col overflow-y-auto border-l border-purple-500/10 bg-[#0B0B0E]">
      {/* Header */}

      <div className="border-b border-purple-500/10 bg-[#111827] p-6">
        <div className="flex items-center gap-3">
          <BookOpen
            className="text-purple-400"
            size={22}
          />

          <div>
            <h2 className="font-semibold text-white">
              Workspace
            </h2>

            <p className="text-sm text-gray-400">
              Save ideas and summaries
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6 p-6">
        {/* AI SUMMARY */}

        <div className="rounded-3xl border border-purple-500/10 bg-[#111827] p-5">
          <div className="mb-4 flex items-center gap-3">
            <Sparkles
              className="text-purple-400"
              size={19}
            />

            <h3 className="font-semibold text-white">
              AI Summary
            </h3>
          </div>

          <button
            onClick={generateSummary}
            disabled={
              !selectedDocument ||
              summaryLoading
            }
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-purple-600 px-4 py-3 font-semibold text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:bg-gray-700 disabled:text-gray-400"
          >
            <Sparkles size={17} />

            {summaryLoading
              ? "Generating..."
              : "Generate Summary"}
          </button>

          <div className="mt-4 max-h-[420px] overflow-y-auto rounded-2xl bg-[#09090B] p-4">
            {!selectedDocument ? (
              <p className="text-sm text-gray-500">
                Select a document to generate
                an AI summary.
              </p>
            ) : summaryLoading ? (
              <p className="text-sm text-purple-300">
                Reading your document and
                generating a summary...
              </p>
            ) : summary ? (
              <div className="whitespace-pre-wrap text-sm leading-7 text-gray-300">
                {summary}
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                No summary has been generated
                yet.
              </p>
            )}
          </div>
        </div>

        {/* NOTES */}

        <div className="rounded-3xl border border-purple-500/10 bg-[#111827] p-5">
          <div className="mb-4 flex items-center gap-3">
            <Pencil
              className="text-purple-400"
              size={19}
            />

            <h3 className="font-semibold text-white">
              Notes
            </h3>
          </div>

          <textarea
            placeholder="Write your notes here..."
            className="h-48 w-full resize-none rounded-2xl bg-[#09090B] p-4 text-sm text-gray-300 outline-none ring-1 ring-transparent transition focus:ring-purple-500/40"
          />
        </div>

        {/* SELECTED DOCUMENT */}

        <div className="rounded-3xl border border-purple-500/10 bg-[#111827] p-5">
          <div className="mb-4 flex items-center gap-3">
            <FileText
              className="text-purple-400"
              size={19}
            />

            <h3 className="font-semibold text-white">
              Selected Document
            </h3>
          </div>

          {selectedDocument ? (
            <div className="rounded-2xl bg-[#09090B] p-4">
              <p className="break-words text-sm font-medium text-white">
                {selectedDocument.name}
              </p>

              <p className="mt-2 text-xs text-gray-500">
                Ready for research and AI
                analysis.
              </p>
            </div>
          ) : (
            <p className="text-sm text-gray-500">
              No document selected.
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}

export default Workspace;