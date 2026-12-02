"use client";

import axios from "axios";
import { ArrowUp, RotateCcw, Sparkles, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const starterPrompts = [
  "Which specialist should I consult for recurring migraines?",
  "What are common early signs of high blood pressure?",
  "How should I prepare for my first cardiology checkup?",
  "When should I call an emergency ambulance for chest pain?",
];

function ChatInput() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesContainerRef = useRef(null);

  useEffect(() => {
    if (chat.length === 0 && !isLoading) return;
    const container = messagesContainerRef.current;
    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [chat, isLoading]);

  const sendMessage = async (rawText) => {
    const userText = rawText.trim();
    if (!userText || isLoading) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: "user",
      text: userText,
    };

    setIsLoading(true);
    setChat((prev) => [...prev, userMsg]);
    setMessage("");

    try {
      const { data } = await axios.post("/api/ask-med", { message: userText });
      setChat((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: "assistant",
          text:
            data?.text ||
            "I could not generate a response right now. Please try again.",
        },
      ]);
    } catch (err) {
      const errMsg =
        err?.response?.data?.error ||
        "Unable to reach the AI assistant right now. Please try again.";
      setChat((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          text: errMsg,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(message);
  };

  return (
    <div className="rounded-[28px] bg-white border border-[#E6ECEE] shadow-[0_12px_36px_rgba(36,59,66,0.06)] overflow-hidden flex flex-col">
      {/* Top Bar */}
      <div className="px-6 py-4 bg-[#FAFAFA] border-b border-[#E6ECEE] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#243B42] text-white">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#0D0D0D]">
              VitaCare Ask-Med AI
            </p>
            <p className="text-[11px] text-[#5C6B70]">
              Ready to answer your health questions
            </p>
          </div>
        </div>

        {chat.length > 0 && (
          <button
            type="button"
            onClick={() => setChat([])}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E6ECEE] bg-white hover:border-[#243B42] text-xs font-medium text-[#243B42] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            New Chat
          </button>
        )}
      </div>

      {/* Messages Area */}
      <div
        ref={messagesContainerRef}
        className="p-5 sm:p-6 min-h-[340px] max-h-[520px] overflow-y-auto space-y-4 bg-white"
      >
        {chat.length === 0 ? (
          <div className="py-6 text-center space-y-6">
            <div className="space-y-2">
              <p className="text-base font-semibold text-[#0D0D0D]">
                How can I help with your health today?
              </p>
              <p className="text-xs text-[#5C6B70]">
                Choose a starter question below or type your own message.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              {starterPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="rounded-2xl bg-[#FAFAFA] hover:bg-[#EAF3F6] border border-[#E6ECEE] hover:border-[#C5DEE6] p-3.5 text-xs sm:text-[13px] text-[#0D0D0D] leading-snug transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          chat.map((msg) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${
                  isUser ? "flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    isUser
                      ? "bg-[#243B42] text-white"
                      : "bg-[#EAF3F6] text-[#243B42]"
                  }`}
                >
                  {isUser ? (
                    <User className="w-4 h-4" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )}
                </div>

                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    isUser
                      ? "bg-[#243B42] text-white rounded-tr-sm"
                      : "bg-[#FAFAFA] border border-[#E6ECEE] text-[#0D0D0D] rounded-tl-sm"
                  }`}
                >
                  <div className="prose prose-sm max-w-none">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {msg.text}
                    </ReactMarkdown>
                  </div>
                </div>
              </div>
            );
          })
        )}

        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EAF3F6] text-[#243B42]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="rounded-2xl rounded-tl-sm bg-[#FAFAFA] border border-[#E6ECEE] px-4 py-3 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#243B42] animate-bounce" />
              <span
                className="h-2 w-2 rounded-full bg-[#243B42] animate-bounce"
                style={{ animationDelay: "150ms" }}
              />
              <span
                className="h-2 w-2 rounded-full bg-[#243B42] animate-bounce"
                style={{ animationDelay: "300ms" }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Input Composer */}
      <div className="p-4 bg-[#FAFAFA] border-t border-[#E6ECEE]">
        <form
          onSubmit={handleSubmit}
          className="relative flex items-center rounded-2xl border border-[#E6ECEE] bg-white focus-within:border-[#243B42] transition-colors"
        >
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe your symptoms or ask a health question..."
            className="flex-1 pl-4 pr-14 py-3.5 text-sm text-[#0D0D0D] placeholder:text-[#5C6B70] resize-none max-h-[160px] min-h-[52px] outline-none bg-transparent"
            rows={1}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            onInput={(e) => {
              const target = e.target;
              target.style.height = "auto";
              target.style.height = `${Math.min(target.scrollHeight, 160)}px`;
            }}
          />
          <button
            type="submit"
            disabled={!message.trim() || isLoading}
            aria-label="Send message"
            className="absolute right-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#243B42] hover:bg-[#1B2D33] text-white disabled:opacity-40 transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

export default ChatInput;
