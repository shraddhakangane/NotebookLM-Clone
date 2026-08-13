import { useEffect, useRef } from "react";
import { Sparkles, FileText, Brain, Search } from "lucide-react";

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
    <main className="flex flex-1 flex-col bg-[#09090B]">
      {/* Header */}

      <header className="border-b border-purple-500/10 bg-[#111827] px-8 py-5 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">
              ECLIPSE
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Research. Reason. Remember.
            </p>
          </div>

          <div className="rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
            AI Research Assistant
          </div>
        </div>
      </header>

      {/* Messages */}

      <div className="flex-1 overflow-y-auto px-8 py-8">
        {messages.length === 0 ? (
          <div className="mx-auto mt-20 max-w-4xl">
            <div className="flex flex-col items-center text-center">
              <div className="mb-8 rounded-full border border-purple-500/20 bg-purple-500/10 p-8">
                <Sparkles
                  size={40}
                  className="text-purple-400"
                />
              </div>

              <h1 className="text-5xl font-bold text-white">
                Welcome to ECLIPSE
              </h1>

              <p className="mt-5 max-w-2xl text-lg text-gray-400">
                Upload PDFs, search information, ask
                questions, generate summaries, and build
                your personal knowledge base.
              </p>
            </div>

            <div className="mt-16 grid gap-6 md:grid-cols-3">
              <div className="rounded-3xl border border-purple-500/10 bg-[#111827] p-6 transition-all duration-300 hover:border-purple-500/30">
                <Search
                  className="mb-4 text-purple-400"
                  size={28}
                />

                <h3 className="mb-2 text-lg font-semibold text-white">
                  Research
                </h3>

                <p className="text-sm text-gray-400">
                  Search through thousands of lines of
                  information instantly.
                </p>
              </div>

              <div className="rounded-3xl border border-purple-500/10 bg-[#111827] p-6 transition-all duration-300 hover:border-purple-500/30">
                <Brain
                  className="mb-4 text-purple-400"
                  size={28}
                />

                <h3 className="mb-2 text-lg font-semibold text-white">
                  Reason
                </h3>

                <p className="text-sm text-gray-400">
                  Ask complex questions and receive
                  contextual answers.
                </p>
              </div>

              <div className="rounded-3xl border border-purple-500/10 bg-[#111827] p-6 transition-all duration-300 hover:border-purple-500/30">
                <FileText
                  className="mb-4 text-purple-400"
                  size={28}
                />

                <h3 className="mb-2 text-lg font-semibold text-white">
                  Remember
                </h3>

                <p className="text-sm text-gray-400">
                  Preserve every conversation and every
                  document.
                </p>
              </div>
            </div>

            <div className="mt-12 rounded-3xl border border-purple-500/10 bg-[#111827] p-8">
              <h3 className="mb-6 text-lg font-semibold text-white">
                Suggested prompts
              </h3>

              <div className="space-y-4">
                <div className="rounded-2xl bg-[#09090B] p-4 text-gray-300">
                  Summarize this document.
                </div>

                <div className="rounded-2xl bg-[#09090B] p-4 text-gray-300">
                  Explain the main concepts.
                </div>

                <div className="rounded-2xl bg-[#09090B] p-4 text-gray-300">
                  Generate important questions.
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-5xl space-y-6">
            {messages.map((message, index) => (
              <MessageBubble
                key={index}
                message={message}
              />
            ))}

            {loading && <TypingIndicator />}

            <div ref={bottomRef}></div>
          </div>
        )}
      </div>

      <ChatInput
        question={question}
        setQuestion={setQuestion}
        askQuestion={askQuestion}
        loading={loading}
      />
    </main>
  );
}

export default ChatArea;