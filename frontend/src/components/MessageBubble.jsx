import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex ${
        isUser
          ? "justify-end"
          : "justify-start"
      }`}
    >
      <div
        className={`max-w-[85%] rounded-2xl p-4 shadow-lg ${
          isUser
            ? "bg-purple-600 text-white"
            : "border border-purple-500/10 bg-[#111827] text-white"
        }`}
      >

        {isUser ? (
          <p className="whitespace-pre-wrap text-sm leading-6">
            {message.text}
          </p>
        ) : (
          <div className="prose prose-invert max-w-none text-sm">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeHighlight]}
            >
              {message.text}
            </ReactMarkdown>
          </div>
        )}

        {!isUser &&
          message.sources?.length > 0 && (
            <div className="mt-4 border-t border-gray-700 pt-3">

              <p className="mb-2 text-xs font-semibold text-purple-300">
                Sources
              </p>

              <div className="space-y-2">
                {message.sources.map(
                  (source, index) => (
                    <div
                      key={index}
                      className="rounded-xl bg-[#09090B] px-3 py-2 text-xs text-gray-400"
                    >
                      📄{" "}
                      {source.source ||
                        source.filename ||
                        "Document"}{" "}
                      {source.chunk
                        ? `— Chunk ${source.chunk}`
                        : ""}
                    </div>
                  )
                )}
              </div>

            </div>
          )}

      </div>
    </div>
  );
}

export default MessageBubble;