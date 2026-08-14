import { useEffect, useRef } from "react";

import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";
import TypingIndicator from "./TypingIndicator";

function ChatArea({
  messages,
  question,
  setQuestion,
  askQuestion,
  loading,
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  return (
    <main className="flex h-full min-w-0 flex-1 flex-col bg-[#09090B]">

      {/* HEADER */}
      <header className="shrink-0 border-b border-purple-500/10 bg-[#111827] px-6 py-5">

        <div className="flex items-center justify-between gap-4">

          <div>
            <h2 className="text-2xl font-bold text-white">
              ECLIPSE
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Research. Reason. Remember.
            </p>
          </div>

          <div className="shrink-0 rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
            AI Research Assistant
          </div>

        </div>

      </header>

      {/* CHAT MESSAGES */}
      <div className="min-h-0 flex-1 overflow-y-auto px-6 py-8">

        {messages.length === 0 ? (
          <div className="mx-auto flex max-w-3xl flex-col items-center pt-24 text-center">

            <div className="mb-8 rounded-full bg-purple-500/10 p-8 text-4xl text-purple-400">
              ✦
            </div>

            <h1 className="text-4xl font-bold text-white">
              Welcome to ECLIPSE
            </h1>

            <p className="mt-5 max-w-xl text-gray-400">
              Upload documents, ask questions,
              generate summaries, and chat with
              your personal knowledge base.
            </p>

            <div className="mt-10 grid w-full grid-cols-1 gap-4 md:grid-cols-3">

              <div className="rounded-2xl border border-purple-500/10 bg-[#111827] p-5 text-left">
                <h3 className="font-semibold text-white">
                  Research
                </h3>

                <p className="mt-2 text-sm text-gray-400">
                  Search through your uploaded
                  documents.
                </p>
              </div>

              <div className="rounded-2xl border border-purple-500/10 bg-[#111827] p-5 text-left">
                <h3 className="font-semibold text-white">
                  Reason
                </h3>

                <p className="mt-2 text-sm text-gray-400">
                  Ask questions and receive
                  contextual answers.
                </p>
              </div>

              <div className="rounded-2xl border border-purple-500/10 bg-[#111827] p-5 text-left">
                <h3 className="font-semibold text-white">
                  Remember
                </h3>

                <p className="mt-2 text-sm text-gray-400">
                  Keep conversations associated
                  with each document.
                </p>
              </div>

            </div>

          </div>
        ) : (
          <div className="mx-auto max-w-4xl space-y-6">

            {messages.map(
              (message, index) => (
                <MessageBubble
                  key={index}
                  message={message}
                />
              )
            )}

            {loading && <TypingIndicator />}

            <div ref={bottomRef} />

          </div>
        )}

      </div>

      {/* CHAT INPUT */}
      <div className="shrink-0">
        <ChatInput
          question={question}
          setQuestion={setQuestion}
          askQuestion={askQuestion}
          loading={loading}
        />
      </div>

    </main>
  );
}

export default ChatArea;