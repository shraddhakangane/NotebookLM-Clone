function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="rounded-3xl border border-purple-500/10 bg-[#111827] px-6 py-5">

        <div className="flex items-center gap-3">

          <div
            className="h-3 w-3 animate-bounce rounded-full bg-purple-400"
            style={{ animationDelay: "0s" }}
          />

          <div
            className="h-3 w-3 animate-bounce rounded-full bg-purple-400"
            style={{ animationDelay: "0.15s" }}
          />

          <div
            className="h-3 w-3 animate-bounce rounded-full bg-purple-400"
            style={{ animationDelay: "0.3s" }}
          />

          <span className="ml-2 text-sm text-gray-400">
            ECLIPSE is thinking...
          </span>

        </div>

      </div>
    </div>
  );
}

export default TypingIndicator;