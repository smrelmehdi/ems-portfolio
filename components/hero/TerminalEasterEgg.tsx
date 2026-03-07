"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";

type MessageRole = "user" | "assistant";
type HistoryItem = { type: "input" | "output" | "system"; text: string };

export default function TerminalEasterEgg() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Array<{ role: MessageRole; content: string }>>([]);
  const [history, setHistory] = useState<HistoryItem[]>([
    { type: "system", text: "EMS terminal v2.0 — AI assistant active." },
    { type: "system", text: "Ask me anything about Mehdi's work. Type 'clear' to reset." },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [leadCaptured, setLeadCaptured] = useState(false);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [cmdHistoryIdx, setCmdHistoryIdx] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const historyRef = useRef<HTMLDivElement>(null);

  // Ctrl + ` toggle
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "`") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Focus input on open
  useEffect(() => {
    if (isOpen && inputRef.current) inputRef.current.focus();
  }, [isOpen]);

  // Auto-scroll
  useEffect(() => {
    if (historyRef.current) {
      historyRef.current.scrollTop = historyRef.current.scrollHeight;
    }
  }, [history, isTyping]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim();
    if (!cmd || isTyping) return;

    setCmdHistory((prev) => [cmd, ...prev.slice(0, 49)]);
    setCmdHistoryIdx(-1);

    if (cmd.toLowerCase() === "clear") {
      setHistory([{ type: "system", text: "EMS terminal v2.0 — AI assistant active." }]);
      setMessages([]);
      setInput("");
      return;
    }

    setHistory((prev) => [...prev, { type: "input", text: cmd }]);
    const newMessages = [...messages, { role: "user" as MessageRole, content: cmd }];
    setMessages(newMessages);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });
      const data = await res.json();
      const reply: string = data.reply ?? "No response.";

      const lines = reply.split("\n").filter((l: string) => l.trim() !== "");
      setHistory((prev) => [
        ...prev,
        ...lines.map((line: string) => ({ type: "output" as const, text: line })),
      ]);
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);

      if (data.leadCaptured) {
        setLeadCaptured(true);
        setHistory((prev) => [
          ...prev,
          { type: "system", text: "✓ Info saved — Mehdi will be in touch soon." },
        ]);
      }
    } catch {
      setHistory((prev) => [
        ...prev,
        { type: "output", text: "Connection error. Try again." },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const idx = Math.min(cmdHistoryIdx + 1, cmdHistory.length - 1);
      setCmdHistoryIdx(idx);
      setInput(cmdHistory[idx] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const idx = Math.max(cmdHistoryIdx - 1, -1);
      setCmdHistoryIdx(idx);
      setInput(idx === -1 ? "" : cmdHistory[idx]);
    }
  };

  return (
    <>
      {/* Trigger button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: leadCaptured ? 1 : 0.3 }}
        whileHover={{ opacity: 1 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-50 rounded-full bg-black/80 p-3 text-white backdrop-blur-sm hover:bg-black transition-colors"
        title="Open Terminal (Ctrl + `)"
      >
        {leadCaptured ? (
          <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        ) : (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        )}
      </motion.button>

      {/* Terminal window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-20 right-4 z-50 w-full max-w-2xl"
          >
            <div className="rounded-xl bg-[#0d1117] border border-white/10 shadow-2xl overflow-hidden">
              {/* Title bar */}
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 bg-white/5">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                    <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                    <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                  </div>
                  <span className="text-xs text-white/40 font-mono">
                    ems-assistant
                    {leadCaptured && (
                      <span className="text-green-400 ml-2">● sent</span>
                    )}
                  </span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white/30 hover:text-white text-xs font-mono transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Output */}
              <div
                ref={historyRef}
                className="h-72 overflow-y-auto p-4 font-mono text-sm space-y-1"
              >
                {history.map((item, i) => (
                  <div
                    key={i}
                    className={
                      item.type === "input"
                        ? "text-green-400"
                        : item.type === "system"
                        ? "text-white/35 text-xs"
                        : "text-white/85"
                    }
                  >
                    {item.type === "input" && (
                      <span className="text-white/25 mr-2 select-none">❯</span>
                    )}
                    {item.text}
                  </div>
                ))}

                {/* Typing indicator */}
                {isTyping && (
                  <div className="flex items-center gap-1 pt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce [animation-delay:0ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce [animation-delay:120ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce [animation-delay:240ms]" />
                  </div>
                )}
              </div>

              {/* Input */}
              <form
                onSubmit={handleSubmit}
                className="border-t border-white/10 px-4 py-3 flex items-center gap-2"
              >
                <span className="text-green-400 font-mono text-sm select-none">❯</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent text-white font-mono text-sm outline-none placeholder:text-white/20 caret-green-400"
                  placeholder={isTyping ? "" : "ask anything..."}
                  disabled={isTyping}
                  autoComplete="off"
                  spellCheck={false}
                />
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
