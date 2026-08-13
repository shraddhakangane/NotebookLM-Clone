import { SendHorizontal } from "lucide-react";

function ChatInput({
  question,
  setQuestion,
  askQuestion,
  loading,
}) {
  return (
    <div className="border-t border-purple-500/10 bg-[#111827] p-6">

      <div className="flex items-center gap-4">

        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !loading) {
              askQuestion();
            }
          }}
          placeholder="Ask anything about your documents..."
          className="flex-1 rounded-2xl border border-gray-800 bg-[#09090B] px-6 py-4 text-white outline-none transition-all duration-300 placeholder:text-gray-500 focus:border-purple-500 focus:shadow-[0_0_25px_rgba(168,85,247,0.2)]"
        />

        <button
          onClick={askQuestion}
          disabled={loading}
          className={`flex items-center gap-3 rounded-2xl px-6 py-4 font-semibold transition-all duration-300 ${
            loading
              ? "cursor-not-allowed bg-gray-700"
              : "bg-purple-600 hover:bg-purple-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.35)]"
          }`}
        >
          <SendHorizontal size={18} />

          {loading ? "Thinking..." : "Send"}
        </button>

      </div>

    </div>
  );
}

export default ChatInput;