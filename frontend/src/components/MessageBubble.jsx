import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-3xl rounded-3xl p-6 transition-all duration-300 ${
          isUser
            ? "border border-purple-500/30 bg-purple-600 text-white shadow-[0_0_30px_rgba(168,85,247,0.25)]"
            : "border border-gray-800 bg-[#111827] text-gray-100"
        }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap leading-7">
            {message.text}
          </p>
        ) : (
          <div className="prose prose-invert max-w-none">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeHighlight]}
            >
              {message.text}
            </ReactMarkdown>
          </div>
        )}

        {!isUser &&
          message.sources &&
          message.sources.length > 0 && (
            <div className="mt-6 border-t border-gray-700 pt-5">
              <p className="mb-4 text-sm font-semibold text-purple-300">
                Sources
              </p>

              <div className="space-y-3">
                {message.sources.map((source, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-gray-700 bg-[#1a1d25] px-4 py-3 text-sm text-gray-300"
                  >
                    📄 {source.source} — Chunk {source.chunk}
                  </div>
                ))}
              </div>
            </div>
          )}
      </div>
    </div>
  );
}

export default MessageBubble;