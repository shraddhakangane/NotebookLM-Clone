import { Send } from "lucide-react";

function ChatInput({
  question,
  setQuestion,
  askQuestion,
  loading,
}) {
  return (
    <div className="shrink-0 border-t border-purple-500/10 bg-[#111827] p-4">

      <div className="mx-auto flex max-w-4xl gap-3">

        <input
          type="text"
          value={question}
          disabled={loading}
          onChange={(e) =>
            setQuestion(e.target.value)
          }
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              !e.shiftKey &&
              !loading
            ) {
              e.preventDefault();
              askQuestion();
            }
          }}
          placeholder="Ask anything about your documents..."
          className="min-w-0 flex-1 rounded-2xl border border-gray-800 bg-[#09090B] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-purple-500"
        />

        <button
          type="button"
          onClick={askQuestion}
          disabled={loading || !question.trim()}
          className="flex shrink-0 items-center gap-2 rounded-2xl bg-purple-600 px-5 py-3 font-semibold transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:bg-gray-700 disabled:text-gray-500"
        >
          <Send size={17} />

          {loading ? "Thinking..." : "Send"}
        </button>

      </div>
    </div>
  );
}

export default ChatInput;