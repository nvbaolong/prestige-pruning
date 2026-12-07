"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePressDepth } from "@/components/interior/press-depth";

const PRESS_SPRING = {
  type: "spring",
  stiffness: 520,
  damping: 34,
  mass: 0.45,
} as const;

const PANEL_SPRING = {
  type: "spring",
  stiffness: 420,
  damping: 34,
  mass: 0.7,
} as const;

type ChatMessage = {
  id: string;
  sender: "bot" | "user";
  text: string;
};

const INITIAL_GREETING =
  "Hi there! Please leave your phone number or email along with what you'd like to discuss, and our team will get back to you soon.";

const REPLY_TEXT =
  "Thank you! Please make sure your phone number or email and enquiry details are included — we'll be in touch with you shortly.";

type FloatingCallButtonProps = {
  variant?: "leaf" | "sun" | "reports";
};

export default function FloatingCallButton({
  variant = "leaf",
}: FloatingCallButtonProps) {
  const reduced = useReducedMotion();
  const { pressed, origin, ref, bind } = usePressDepth();

  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "welcome", sender: "bot", text: INITIAL_GREETING },
  ]);
  const listRef = useRef<HTMLDivElement>(null);

  const tiltX = !reduced && pressed && origin ? origin.y * -4 : 0;
  const tiltY = !reduced && pressed && origin ? origin.x * 4 : 0;

  const styles = {
    leaf: {
      brandName: "Prestige Pruning",
      bg: "bg-[var(--leaf)]",
      text: "text-[var(--ink)]",
      headerBg: "bg-[var(--forest)]",
      userBubble: "bg-[var(--forest)] text-[var(--sand-on-dark)]",
      sendBtn: "bg-[var(--leaf)] text-[var(--ink)]",
      dot: "bg-[var(--leaf)]",
    },
    sun: {
      brandName: "Prestige Home Trees",
      bg: "bg-[var(--hedges-sun)]",
      text: "text-[var(--forest)]",
      headerBg: "bg-[var(--forest)]",
      userBubble: "bg-[var(--forest)] text-[var(--sand-on-dark)]",
      sendBtn: "bg-[var(--hedges-sun)] text-[var(--forest)]",
      dot: "bg-[var(--hedges-sun)]",
    },
    reports: {
      brandName: "Prestige Arborist Reports",
      bg: "bg-[var(--reports-blue)]",
      text: "text-[var(--sand-on-dark)]",
      headerBg: "bg-[var(--reports-blue)]",
      userBubble: "bg-[var(--reports-blue)] text-[var(--sand-on-dark)]",
      sendBtn: "bg-[var(--reports-blue)] text-[var(--sand-on-dark)]",
      dot: "bg-[var(--reports-sky)]",
    },
  }[variant];

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setDraft("");

    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: REPLY_TEXT,
        },
      ]);
    }, 450);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={`Chat with ${styles.brandName}`}
            initial={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, y: 14, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, y: 10, scale: 0.96 }
            }
            transition={reduced ? { duration: 0.12 } : PANEL_SPRING}
            className="flex w-[calc(100vw-40px)] max-w-[360px] flex-col overflow-hidden rounded-[18px] border border-[var(--line)] bg-[var(--sand)] shadow-[0_24px_56px_-12px_rgba(20,39,28,0.38)]"
          >
            {/* Chat Header */}
            <div
              className={`flex items-center justify-between px-5 py-4 ${styles.headerBg}`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${styles.dot}`}
                />
                <div className="flex flex-col">
                  <p className="font-outfit text-[16px] font-semibold leading-tight text-[var(--sand-on-dark)]">
                    {styles.brandName}
                  </p>
                  <p className="font-dm-sans text-[12px] text-[rgba(243,239,228,0.75)]">
                    We&apos;ll reply shortly
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[rgba(243,239,228,0.8)] transition-colors hover:bg-white/10 hover:text-white"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M5 5L15 15M15 5L5 15" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div
              ref={listRef}
              className="flex max-h-[280px] min-h-[190px] flex-col gap-3 overflow-y-auto px-4 py-4"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-[14px] px-4 py-3 font-dm-sans text-[14px] leading-[21px] ${
                      msg.sender === "user"
                        ? `${styles.userBubble} rounded-br-[4px]`
                        : "rounded-bl-[4px] border border-[var(--line)] bg-white text-[var(--ink)]"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 border-t border-[var(--line)] bg-white/80 p-3"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Phone or email, and how we can help..."
                className="min-w-0 flex-1 rounded-[10px] border border-[var(--line)] bg-[var(--sand)] px-3.5 py-2.5 font-dm-sans text-[14px] text-[var(--ink)] placeholder:text-[var(--slate)] focus:border-[var(--eucalypt)] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className={`inline-flex h-[40px] shrink-0 cursor-pointer items-center justify-center rounded-[10px] px-4 font-dm-sans text-[14px] font-semibold transition-all hover:brightness-95 ${styles.sendBtn}`}
              >
                Send
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Sticky Chat Trigger Button */}
      <div className="relative inline-flex items-center justify-center">
        {!reduced && !open && (
          <motion.span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-full ${styles.bg}`}
            initial={{ scale: 1, opacity: 0.45 }}
            animate={{ scale: [1, 1.18, 1.28], opacity: [0.45, 0.18, 0] }}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              repeatDelay: 1.4,
              ease: "easeOut",
            }}
          />
        )}

        <motion.button
          ref={ref}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Close chat" : "Ask an arborist"}
          {...bind}
          initial={reduced ? false : { opacity: 0, y: 16, scale: 0.94 }}
          animate={{
            opacity: 1,
            y: pressed && !reduced ? 1 : 0,
            scale: pressed && !reduced ? 0.96 : 1,
            rotateX: tiltX,
            rotateY: tiltY,
          }}
          whileHover={reduced ? undefined : { y: -2 }}
          transition={reduced ? { duration: 0 } : PRESS_SPRING}
          style={{ transformPerspective: 600 }}
          className={`relative inline-flex cursor-pointer items-center gap-[10px] rounded-full ${styles.bg} px-[22px] py-[14px] font-dm-sans text-[15px] font-semibold leading-[20px] ${styles.text} shadow-[0_12px_28px_-6px_rgba(20,39,28,0.45),0_0_0_1px_rgba(23,32,26,0.08)] transition-colors hover:brightness-95 sm:px-[24px] sm:py-[15px] sm:text-[16px]`}
        >
          {open ? (
            <svg
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M5 5L15 15M15 5L5 15" />
            </svg>
          ) : (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          )}
          <span className="whitespace-nowrap">
            {open ? "Close chat" : "Ask an arborist"}
          </span>
        </motion.button>
      </div>
    </div>
  );
}
