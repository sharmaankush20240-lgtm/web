import { useEffect, useRef, useState } from "react";
import { MessageCircle, RotateCcw, Send, X } from "lucide-react";
import { BUDDY_STARTER_QUESTIONS, CONTACT } from "../data/studioData";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
}

interface BuddyWidgetProps {
  open: boolean;
  onToggle: (open: boolean) => void;
  queuedPrompt: string | null;
  onClearQueuedPrompt: () => void;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: "buddy-welcome",
  role: "assistant",
  text: "Hi! I’m Buddy, Ankush Studio’s help assistant. Ask me about photography, editing, image annotation, logo design, trending firm ads, web or app development, starting prices, or how to request a project.",
};

export function BuddyWidget({
  open,
  onToggle,
  queuedPrompt,
  onClearQueuedPrompt,
}: BuddyWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, error]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onToggle(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onToggle]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setError(null);
    setLoading(true);

    try {
      const apiMessages = nextHistory
        .filter((m) => m.id !== WELCOME_MESSAGE.id)
        .map((m) => ({ role: m.role, text: m.text }));

      const res = await fetch("/api/buddy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          typeof data?.error === "string"
            ? data.error
            : "Could not reach Buddy right now. Please try again."
        );
      }

      const replyText =
        typeof data?.reply === "string" && data.reply.trim()
          ? data.reply.trim()
          : "I couldn't generate an answer just now. Please try asking again.";

      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", text: replyText },
      ]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Unable to connect to Buddy right now.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open && queuedPrompt) {
      sendMessage(queuedPrompt);
      onClearQueuedPrompt();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, queuedPrompt]);

  const handleReset = () => {
    setMessages([WELCOME_MESSAGE]);
    setError(null);
    setInput("");
  };

  return (
    <>
      {/* Floating launcher button */}
      {!open && (
        <button
          type="button"
          onClick={() => onToggle(true)}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-blue-600 text-white text-sm font-medium shadow-lg hover:bg-blue-700 transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          aria-label="Open Buddy help assistant"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span className="whitespace-nowrap">Ask Buddy</span>
        </button>
      )}

      {/* Bank / BSES style floating help drawer */}
      {open && (
        <aside
          role="dialog"
          aria-label="Buddy Studio Assistant"
          className="fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-5 sm:right-5 sm:w-[390px] h-[min(560px,calc(100dvh-2rem))] z-50 bg-white rounded-2xl border border-zinc-200 shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-zinc-950 text-white px-4 py-3.5 flex items-center justify-between gap-3 shrink-0">
            <div className="min-w-0">
              <h2 className="font-display text-base font-bold leading-tight truncate">
                Buddy
              </h2>
              <p className="text-[11px] text-zinc-300 truncate">
                Ankush Studio Help Assistant
              </p>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                className="w-8 h-8 rounded-lg text-zinc-300 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Reset conversation"
                title="New chat"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onToggle(false)}
                className="w-8 h-8 rounded-lg text-zinc-300 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close Buddy"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#fafafa]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white rounded-br-sm"
                      : "bg-white text-zinc-800 border border-zinc-200 rounded-bl-sm"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Quick FAQ starters shown before first user message */}
            {messages.length === 1 && !loading && (
              <div className="pt-2 space-y-1.5">
                <p className="text-[11px] font-medium text-zinc-500 px-0.5">
                  Common questions
                </p>
                {BUDDY_STARTER_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="block w-full text-left px-3 py-2 text-xs text-zinc-700 bg-white border border-zinc-200 rounded-lg hover:border-blue-400 hover:text-blue-700 transition-colors cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-zinc-200 rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-xs text-zinc-500">
                  Buddy is typing…
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="bg-red-50 border border-red-200 text-red-800 rounded-xl px-3.5 py-2.5 text-xs leading-relaxed"
              >
                {error}
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Input footer */}
          <div className="bg-white border-t border-zinc-200 p-3 shrink-0 space-y-2">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a doubt about your project..."
                disabled={loading}
                className="flex-1 min-w-0 px-3.5 py-2 text-sm bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="w-10 h-10 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:bg-zinc-200 disabled:text-zinc-400 flex items-center justify-center shrink-0 transition-colors cursor-pointer disabled:cursor-not-allowed"
                aria-label="Send message to Buddy"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            <div className="flex items-center justify-between text-[11px] text-zinc-500 px-0.5">
              <span>Need human help?</span>
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-blue-600 hover:underline tabular-nums"
              >
                WhatsApp {CONTACT.whatsappDisplay}
              </a>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}
