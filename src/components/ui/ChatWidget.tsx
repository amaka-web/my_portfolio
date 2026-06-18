import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { projects, personal, skills } from "@/data";

interface Message {
  role: "user" | "assistant";
  content: string;
}

// Smart response system that generates contextual answers
const generateResponse = (input: string): string => {
  const lower = input.toLowerCase();

  // Project-related queries
  if (lower.includes("project") || lower.includes("work") || lower.includes("built")) {
    const projectNames = projects.map((p) => p.title).join(", ");
    return `I've worked on several amazing projects: ${projectNames}. Each one taught me something new about building scalable, user-centered applications. What specifically interests you?`;
  }

  if (lower.includes("todo") || lower.includes("task")) {
    return "The Next Todo app is a task management tool I built with Next.js. It features smooth animations, real-time updates, and a beautiful interface for staying productive. Check it out at next-todo-kz5k.vercel.app!";
  }

  if (lower.includes("markdown") || lower.includes("editor")) {
    return "The Markdown Preview app is a real-time editor where you can write markdown and instantly see the rendered output. It's perfect for documentation or blog writing. Visit markdown-preview-azure.vercel.app to try it!";
  }

  if (lower.includes("ecommerce") || lower.includes("shop") || lower.includes("store")) {
    return "My E-Commerce Platform showcases a complete shopping experience with product filtering, cart management, and smooth checkout flow. Built with React, Next.js, and integrated with Stripe. Live at e-commerce-tz98.vercel.app!";
  }

  if (lower.includes("spot") || lower.includes("music") || lower.includes("streaming")) {
    return "Spot is my music streaming interface inspired by Spotify. It features player controls, playlist management, and beautiful album artwork. It demonstrates advanced state management and Web Audio API integration. Check it out at spot-eta.vercel.app!";
  }

  // Skills-related queries
  if (lower.includes("skill") || lower.includes("tech") || lower.includes("stack")) {
    const coreSkills = skills.core.join(", ");
    const tools = skills.tools.join(", ");
    return `My core technologies include: ${coreSkills}. For styling and animation, I use ${skills.styling.join(", ")}. I'm also proficient with ${tools}. Always learning new things! 🚀`;
  }

  if (lower.includes("react") || lower.includes("typescript")) {
    return "React and TypeScript are my go-to for building robust, scalable applications. I love the type safety TypeScript brings and React's component-based architecture. They've been central to all my recent projects!";
  }

  if (lower.includes("tailwind")) {
    return "Tailwind CSS is my favorite for styling. The utility-first approach is super efficient, and combined with component composition, it makes building beautiful UIs incredibly fast. I use it across all my projects!";
  }

  // Experience-related queries
  if (lower.includes("experience") || lower.includes("years") || lower.includes("background")) {
    return `I have ${personal.yearsExperience}+ years of experience as a Frontend Software Engineer. I specialize in building beautiful, performant web experiences with React, TypeScript, and modern CSS. I've completed ${personal.projectsCompleted}+ projects with exceptional results!`;
  }

  // Location & Contact
  if (lower.includes("location") || lower.includes("where")) {
    return `I'm based in ${personal.location}. Open to remote work and collaborations globally! You can reach me at ${personal.email} or check out my GitHub and LinkedIn for more of my work.`;
  }

  if (lower.includes("email") || lower.includes("contact") || lower.includes("reach")) {
    return `Feel free to reach out! My email is ${personal.email}. You can also find me on GitHub and LinkedIn. I'm always excited to connect with fellow developers and discuss interesting projects!`;
  }

  // Greeting and small talk
  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
    return `Hey! 👋 Welcome to my portfolio! I'm Chiamaka, a Frontend Software Engineer. Feel free to ask me about my projects, skills, experience, or anything else. How can I help?`;
  }

  if (lower.includes("how are you") || lower.includes("how's it going")) {
    return "I'm doing great, thanks for asking! 😊 I'm excited to share my work and discuss web development. What would you like to know?";
  }

  if (lower.includes("what") && (lower.includes("do you") || lower.includes("can you"))) {
    return "I can tell you about my projects, skills, experience, and tech stack. Ask me anything about web development, React, design systems, or my professional background. I'm here to help!";
  }

  if (lower.includes("beautiful") || lower.includes("design") || lower.includes("amazing")) {
    return "Thank you! Design and user experience are crucial to everything I build. I believe great interfaces should be intuitive, accessible, and delightful to use. Performance and aesthetics go hand in hand! ✨";
  }

  // Default helpful response
  return "That's a great question! I'm knowledgeable about web development, React, TypeScript, Tailwind CSS, and my project portfolio. Feel free to ask me specifically about any of these areas or my experience. I'm here to help! 💡";
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `✨ Welcome! I'm Chiamaka's portfolio assistant. Ask me about my projects, skills, experience, or anything else. What would you like to know?`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 300);
  }, [open]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg: Message = { role: "user", content: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    // Simulate thinking delay for better UX
    setTimeout(() => {
      const response = generateResponse(input);
      setMessages((prev) => [...prev, { role: "assistant", content: response }]);
      setLoading(false);
    }, 500);
  };

  return (
    <>
      {/* Chat bubble toggle */}
      <motion.button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#7a7a7a] text-white shadow-2xl flex items-center justify-center hover:shadow-[0_0_30px_rgba(122,122,122,0.4)] transition-all duration-300 hover:bg-[#6a6a6a]"
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.92 }}
        aria-label="Open chat"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={20} />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle size={20} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-6 z-50 w-80 md:w-96 bg-gradient-to-br from-white to-[var(--color-cream-pale)] border border-[var(--color-rule)] shadow-2xl flex flex-col overflow-hidden"
            style={{ borderRadius: "12px", maxHeight: "70vh" }}
          >
            {/* Header */}
            <div className="px-5 py-4 bg-[#7a7a7a] text-white flex items-center gap-3">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles size={16} />
              </motion.div>
              <div>
                <p className="font-body text-sm font-medium">Chiamaka's Assistant</p>
                <p className="font-mono text-xs text-white/60">Always here to help</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-white via-[var(--color-cream-pale)] to-white">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-3 text-sm font-body leading-relaxed rounded-lg ${
                      msg.role === "user"
                        ? "bg-[#7a7a7a] text-white shadow-md"
                        : "bg-white text-[var(--color-ink)] border border-[var(--color-rule)] shadow-sm"
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              {loading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="bg-white border border-[var(--color-rule)] px-4 py-3 flex items-center gap-2 rounded-lg">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.6, repeat: Infinity }}
                      className="w-2 h-2 rounded-full bg-[#7a7a7a]"
                    />
                    <span className="text-xs text-[var(--color-ink-muted)] font-mono">Thinking…</span>
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t border-[var(--color-rule)] bg-white flex gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Ask me anything…"
                className="flex-1 px-3 py-2 text-sm font-body bg-[var(--bg-tertiary)] border border-[var(--border-color)] outline-none focus:border-[#7a7a7a] focus:ring-1 focus:ring-[#7a7a7a] transition-all duration-200 placeholder:text-[var(--text-muted)] rounded"
                disabled={loading}
              />
              <motion.button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-3 py-2 bg-[#7a7a7a] text-white hover:shadow-lg hover:bg-[#6a6a6a] disabled:opacity-40 transition-all duration-200 rounded"
                aria-label="Send"
              >
                <Send size={14} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}