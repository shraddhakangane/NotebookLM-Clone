import { useState } from "react";
import {
  BookOpen,
  Pencil,
  Sparkles,
} from "lucide-react";

import { generateSummary } from "../services/api";

function Workspace({ selectedDocument }) {
  const [summary, setSummary] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSummary = async () => {
    if (!selectedDocument) {
      alert("Please select a document.");
      return;
    }

    try {
      setLoading(true);

      const data = await generateSummary(
        selectedDocument.name
      );

      setSummary(data.summary);
    } catch (error) {
      console.error(error);

      setSummary(
        "Unable to generate a summary."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside className="w-[22%] border-l border-purple-500/10 bg-[#0B0B0E] flex flex-col">
      <div className="border-b border-purple-500/10 bg-[#111827] p-6">
        <div className="flex items-center gap-3">
          <BookOpen
            className="text-purple-400"
            size={20}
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

      <div className="space-y-6 overflow-y-auto p-6">
        <div className="rounded-3xl border border-purple-500/10 bg-[#111827] p-5">
          <div className="mb-4 flex items-center gap-3">
            <Sparkles
              className="text-purple-400"
              size={18}
            />

            <h3 className="font-semibold text-white">
              AI Summary
            </h3>
          </div>

          <button
            onClick={handleSummary}
            disabled={loading}
            className="mb-4 w-full rounded-2xl bg-purple-600 px-4 py-3 font-medium text-white transition hover:bg-purple-500"
          >
            {loading
              ? "Generating..."
              : "Generate Summary"}
          </button>

          <div className="max-h-72 overflow-y-auto rounded-2xl bg-[#09090B] p-4 text-sm text-gray-300">
            {summary ||
              "No summary has been generated yet."}
          </div>
        </div>

        <div className="rounded-3xl border border-purple-500/10 bg-[#111827] p-5">
          <div className="mb-4 flex items-center gap-3">
            <Pencil
              className="text-purple-400"
              size={18}
            />

            <h3 className="font-semibold text-white">
              Notes
            </h3>
          </div>

          <textarea
            value={notes}
            onChange={(e) =>
              setNotes(e.target.value)
            }
            placeholder="Write your notes here..."
            className="h-48 w-full resize-none rounded-2xl bg-[#09090B] p-4 text-sm text-gray-300 outline-none"
          />
        </div>

        <div className="rounded-3xl border border-purple-500/10 bg-[#111827] p-5">
          <h3 className="mb-4 font-semibold text-white">
            Selected document
          </h3>

          <p className="break-words text-sm text-gray-400">
            {selectedDocument
              ? selectedDocument.name
              : "No document selected"}
          </p>
        </div>
      </div>
    </aside>
  );
}

export default Workspace;