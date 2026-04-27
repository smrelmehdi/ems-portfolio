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
  const [hasActivated, setHasActivated] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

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

  // Activate button + show bubble after delay
  useEffect(() => {
    const activateTimer = setTimeout(() => {
      setHasActivated(true);
      setShowBubble(true);
    }, 7000);
    return () => clearTimeout(activateTimer);
  }, []);

  // Auto-dismiss bubble
  useEffect(() => {
    if (!showBubble) return;
    const dismissTimer = setTimeout(() => setShowBubble(false), 5000);
    return () => clearTimeout(dismissTimer);
  }, [showBubble]);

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
      // Restore focus so the user can keep typing without clicking again
      requestAnimationFrame(() => inputRef.current?.focus());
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
      {/* Trigger button + popup bubble */}
      <div className="fixed bottom-6 right-4 md:bottom-4 z-50 flex flex-col items-end gap-2">

        {/* Popup bubble */}
        <AnimatePresence>
          {showBubble && !isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative bg-[#0d1117] border border-green-500/40 rounded-lg px-4 py-2.5 shadow-lg shadow-green-500/10 cursor-pointer"
              onClick={() => { setShowBubble(false); setIsOpen(true); }}
            >
              <p className="font-mono text-sm text-green-400 whitespace-nowrap flex items-center gap-1">
                <span className="text-white/40 mr-1">❯</span>
                got a project in mind?
                <span className="inline-block w-2 h-4 bg-green-400 ml-0.5 animate-pulse" />
              </p>
              {/* Tail */}
              <div className="absolute -bottom-1.5 right-5 w-3 h-3 bg-[#0d1117] border-r border-b border-green-500/40 rotate-45" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Button */}
        <motion.button
          initial={{ opacity: 0.3 }}
          animate={{
            opacity: leadCaptured ? 1 : hasActivated ? 1 : 0.3,
          }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          whileHover={{ opacity: 1, scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => { setIsOpen(true); setShowBubble(false); }}
          title="Open Terminal (Ctrl + `)"
          className={`relative rounded-full p-3 text-white backdrop-blur-sm transition-all duration-500 ${
            leadCaptured
              ? "bg-green-500/20 border border-green-500/60 shadow-lg shadow-green-500/20"
              : hasActivated
              ? "bg-[#0d1117] border border-green-500/50 shadow-lg shadow-green-500/15"
              : "bg-black/80 border border-transparent"
          }`}
        >
          {/* Glow ring on activated */}
          {hasActivated && !leadCaptured && (
            <span className="absolute inset-0 rounded-full border border-green-500/30 animate-ping" />
          )}

          {leadCaptured ? (
            <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : hasActivated ? (
            <span className="font-mono text-sm text-green-400 font-bold leading-none px-0.5 flex items-center gap-0.5">
              <span className="text-white/50">&gt;</span>_
            </span>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          )}
        </motion.button>
      </div>

      {/* Terminal window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-0 right-0 z-50 w-full md:bottom-20 md:right-4 md:max-w-2xl"
          >
            <div className="rounded-t-xl md:rounded-xl bg-[#0d1117] border border-white/10 shadow-2xl overflow-hidden">
              {/* Title bar */}
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 bg-white/5">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => { setIsOpen(false); setIsMinimized(false); }}
                      className="w-3 h-3 rounded-full bg-[#ff5f57] hover:brightness-90 transition-all"
                      title="Close"
                    />
                    <button
                      onClick={() => setIsMinimized((v) => !v)}
                      className="w-3 h-3 rounded-full bg-[#febc2e] hover:brightness-90 transition-all"
                      title="Minimize"
                    />
                    <button
                      onClick={() => setIsMinimized(false)}
                      className="w-3 h-3 rounded-full bg-[#28c840] hover:brightness-90 transition-all"
                      title="Restore"
                    />
                  </div>
                  <span className="text-xs text-white/40 font-mono">
                    ems-assistant
                    {leadCaptured && (
                      <span className="text-green-400 ml-2">● sent</span>
                    )}
                  </span>
                </div>
                <button
                  onClick={() => { setIsOpen(false); setIsMinimized(false); }}
                >
                  ✕
                </button>
              </div>

              {/* Output */}
              <div
                ref={historyRef}
                style={{ display: isMinimized ? "none" : undefined }}
                className="h-48 md:h-72 overflow-y-auto p-3 md:p-4 font-mono text-xs md:text-sm space-y-1"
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
                style={{ display: isMinimized ? "none" : undefined }}
                className="border-t border-white/10 px-3 md:px-4 py-3 flex items-center gap-2"
              >
                <span className="text-green-400 font-mono text-sm select-none">❯</span>
                <input
                  ref={inputRef}
                  type="text"
                  inputMode="text"
                  enterKeyHint="send"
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
