"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { pickServices } from "./services";
import s from "./AskTerminal.module.css";

type Line = { kind: "sys" | "in" | "out" | "ok"; text: string };
type Msg = { role: "user" | "assistant"; content: string };

const WHATSAPP = "971585157295";
const HELLO: Line[] = [
  { kind: "sys", text: "mehdi.dev terminal · AI assistant online" },
  { kind: "sys", text: "Ask anything about my work, services or process. Type 'help' for commands." },
];
const SUGGESTIONS = ["What do you build?", "How does a project work?", "Show me your work", "hire"];
const HELP = [
  "help       show this list",
  "hire       start a project (opens the brief)",
  "whatsapp   message me on WhatsApp",
  "clear      clear the screen",
  "exit       close the terminal",
  "…or just type a question.",
].join("\n");

export default function AskTerminal() {
  const [open, setOpen] = useState(false);
  const [mini, setMini] = useState(false);
  const [max, setMax] = useState(false);
  const [visible, setVisible] = useState(false);
  const [lines, setLines] = useState<Line[]>(HELLO);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [past, setPast] = useState<string[]>([]);
  const [pastIdx, setPastIdx] = useState(-1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Show the button once the visitor leaves the hero, so the hero stays clean.
  useEffect(() => {
    // On the home page, wait until the intro film is over so the pill never covers its buttons.
    const onScroll = () => {
      const hero = document.getElementById("top");
      setVisible(hero ? hero.getBoundingClientRect().bottom < window.innerHeight * 0.5 : window.scrollY > window.innerHeight * 0.6);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // "/" or Ctrl+` opens it from anywhere; Esc closes.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest("input, textarea, [contenteditable]");
      if ((e.key === "/" && !typing) || (e.ctrlKey && e.key === "`")) {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
        setMini(false);
        setMax(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open && !mini) requestAnimationFrame(() => inputRef.current?.focus());
  }, [open, mini]);

  const close = () => {
    setOpen(false);
    setMini(false);
    setMax(false);
  };

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines, busy]);

  const add = (l: Line[]) => setLines((v) => [...v, ...l]);

  /** Types the reply out like a terminal. */
  const typeOut = useCallback((text: string) => {
    return new Promise<void>((done) => {
      let i = 0;
      setLines((v) => [...v, { kind: "out", text: "" }]);
      const step = Math.max(1, Math.round(text.length / 90));
      const t = setInterval(() => {
        i = Math.min(text.length, i + step);
        setLines((v) => {
          const copy = v.slice();
          copy[copy.length - 1] = { kind: "out", text: text.slice(0, i) };
          return copy;
        });
        if (i >= text.length) {
          clearInterval(t);
          done();
        }
      }, 16);
    });
  }, []);

  async function run(raw: string) {
    const cmd = raw.trim();
    if (!cmd || busy) return;
    setPast((p) => [cmd, ...p.slice(0, 49)]);
    setPastIdx(-1);
    setInput("");
    add([{ kind: "in", text: cmd }]);
    const lower = cmd.toLowerCase();

    if (lower === "clear") return setLines(HELLO.slice(0, 1));
    if (lower === "exit") return close();
    if (lower === "help") return add([{ kind: "out", text: HELP }]);
    if (lower === "whatsapp") {
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hi Mehdi, I'd like to start a project.")}`, "_blank", "noopener");
      return add([{ kind: "ok", text: "✓ Opening WhatsApp…" }]);
    }
    if (lower === "hire") {
      add([{ kind: "ok", text: "✓ Taking you to the brief…" }]);
      pickServices([]);
      setTimeout(() => {
        close();
        const el = document.getElementById("contact");
        if (el) el.scrollIntoView({ behavior: "smooth" });
        else window.location.href = "/#contact";
      }, 500);
      return;
    }

    const next = [...msgs, { role: "user" as const, content: cmd }];
    setMsgs(next);
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      const reply: string = data.reply ?? "No response. Try again in a moment.";
      setBusy(false);
      await typeOut(reply);
      setMsgs((m) => [...m, { role: "assistant", content: reply }]);
      if (data.leadCaptured) add([{ kind: "ok", text: "✓ Details saved. Mehdi will be in touch soon." }]);
    } catch {
      setBusy(false);
      add([{ kind: "sys", text: "Connection error. Try again, or type 'whatsapp'." }]);
    } finally {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowUp" && past.length) {
      e.preventDefault();
      const i = Math.min(past.length - 1, pastIdx + 1);
      setPastIdx(i);
      setInput(past[i]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const i = pastIdx - 1;
      setPastIdx(Math.max(-1, i));
      setInput(i >= 0 ? past[i] : "");
    }
  }

  return (
    <>
      <AnimatePresence>
        {visible && !open && (
          <motion.button
            key="fab"
            type="button"
            className={s.fab}
            onClick={() => setOpen(true)}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            aria-label="Open the Ask Mehdi terminal"
          >
            <span className={s.prompt}>›</span> ask mehdi <span className={s.cursor} aria-hidden /> <span className={s.kbd}>/</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            className={`${s.panel} ${mini ? s.mini : ""} ${max && !mini ? s.max : ""}`}
            layout
            role="dialog"
            aria-label="Ask Mehdi terminal"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            style={{ transformOrigin: "100% 100%" }}
          >
            <div className={s.bar} onDoubleClick={() => setMini((v) => !v)}>
              <div className={s.lights}>
                <button type="button" className={`${s.light} ${s.red}`} onClick={close} aria-label="Close terminal"><span>×</span></button>
                <button type="button" className={`${s.light} ${s.yellow}`} onClick={() => setMini((v) => !v)} aria-label={mini ? "Restore terminal" : "Minimise terminal"}><span>−</span></button>
                <button type="button" className={`${s.light} ${s.green}`} onClick={() => { setMini(false); setMax((v) => !v); }} aria-label={max ? "Restore size" : "Expand terminal"}><span>+</span></button>
              </div>
              <button type="button" className={s.barTitle} onClick={() => mini && setMini(false)}>mehdi@dubai: ~{mini ? "  (click to open)" : ""}</button>
              <button type="button" className={s.close} onClick={close} aria-label="Close">esc ✕</button>
            </div>

            {!mini && (
            <>
            <div ref={bodyRef} className={s.body} aria-live="polite">
              {lines.map((l, i) => (
                <div key={i} className={s[l.kind]}>
                  {l.kind === "in" && <span className={s.prompt}>› </span>}
                  {l.text}
                </div>
              ))}
              {msgs.length === 0 && (
                <div className={s.chips}>
                  {SUGGESTIONS.map((q) => (
                    <button key={q} type="button" className={s.chip} onClick={() => run(q)}>{q}</button>
                  ))}
                </div>
              )}
              {busy && <div className={`${s.sys} ${s.dots}`}>thinking</div>}
            </div>

            <form
              className={s.form}
              onSubmit={(e) => {
                e.preventDefault();
                run(input);
              }}
            >
              <span className={s.prompt}>›</span>
              <input
                ref={inputRef}
                className={s.input}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="ask anything, or type 'help'"
                aria-label="Message"
                autoComplete="off"
                spellCheck={false}
              />
            </form>
            </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
