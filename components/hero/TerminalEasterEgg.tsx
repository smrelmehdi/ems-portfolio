"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";

const commands: Record<string, string> = {
  help: "Available commands: about, skills, projects, contact, secret, clear",
  about: "Full-stack developer & marketing systems architect. Turning ideas into scalable digital products.",
  skills: "React • Next.js • TypeScript • Node.js • Python • Marketing Automation • Analytics • SEO",
  projects: "Portfolio site • E-commerce platforms • CRM integrations • Marketing dashboards",
  contact: "Email: hello@example.com | LinkedIn: /in/yourname",
  secret: "🎉 You found the easter egg! Press Konami code for more...",
  clear: "",
};

export default function TerminalEasterEgg() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<Array<{ type: "input" | "output"; text: string }>>([
    { type: "output", text: "Terminal activated. Type 'help' for commands." },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const historyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Ctrl + ` toggles terminal
      if (e.ctrlKey && e.key === "`") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };

    document.addEventListener("keydown", handleKeyPress);
    return () => document.removeEventListener("keydown", handleKeyPress);
  }, []);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (historyRef.current) {
      historyRef.current.scrollTop = historyRef.current.scrollHeight;
    }
  }, [history]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    
    if (cmd === "clear") {
      setHistory([]);
    } else {
      const output = commands[cmd] || `Command not found: ${cmd}. Type 'help' for available commands.`;
      setHistory((prev) => [
        ...prev,
        { type: "input", text: `$ ${input}` },
        { type: "output", text: output },
      ]);
    }
    
    setInput("");
  };

  return (
    <>
      {/* Hint button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        whileHover={{ opacity: 1 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-50 rounded-full bg-black/80 p-3 text-white backdrop-blur-sm hover:bg-black transition-colors"
        title="Open Terminal (Ctrl + `)"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </motion.button>

      {/* Terminal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-20 right-4 z-50 w-full max-w-2xl"
          >
            <div className="rounded-xl bg-black/95 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 bg-white/5">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-xs text-white/60 ml-2">terminal@portfolio</span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Content */}
              <div ref={historyRef} className="h-64 overflow-y-auto p-4 font-mono text-sm">
                {history.map((item, i) => (
                  <div
                    key={i}
                    className={item.type === "input" ? "text-green-400" : "text-white/80"}
                  >
                    {item.text}
                  </div>
                ))}
              </div>

              {/* Input */}
              <form onSubmit={handleSubmit} className="border-t border-white/10 p-4 flex items-center gap-2">
                <span className="text-green-400 font-mono">$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 bg-transparent text-white font-mono outline-none"
                  placeholder="Type a command..."
                  autoComplete="off"
                />
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
