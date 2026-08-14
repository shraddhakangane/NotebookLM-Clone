function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="rounded-2xl border border-purple-500/10 bg-[#111827] px-5 py-4">

        <div className="flex gap-2">

          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-purple-400" />

          <span
            className="h-2.5 w-2.5 animate-bounce rounded-full bg-purple-400"
            style={{
              animationDelay: "0.15s",
            }}
          />

          <span
            className="h-2.5 w-2.5 animate-bounce rounded-full bg-purple-400"
            style={{
              animationDelay: "0.3s",
            }}
          />

        </div>

      </div>
    </div>
  );
}

export default TypingIndicator;