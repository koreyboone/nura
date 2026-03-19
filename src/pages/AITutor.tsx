import { Link } from "react-router-dom";
import { Sparkles, Plus, Search, Send, Paperclip } from "lucide-react";

const conversations = [
  { title: "Calculus Help", preview: "Can you explain limits and continuity...", time: "2 hours ago", active: true },
  { title: "Essay Review", preview: "Here's feedback on your thesis statement...", time: "Yesterday" },
  { title: "Python Debugging", preview: "The issue is in your for loop on line 23...", time: "2 days ago" },
  { title: "ML Study Guide", preview: "Here's a summary of supervised learning...", time: "3 days ago" },
  { title: "Physics Homework", preview: "For projectile motion, remember to...", time: "Last week" },
];

const messages = [
  {
    role: "ai",
    text: "Hi Sarah! 🎓 I'm happy to help with calculus. What topic are you working on?",
  },
  {
    role: "user",
    text: "I'm struggling with limits. Can you explain the epsilon-delta definition?",
  },
  {
    role: "ai",
    text: "Great question! The formal definition states:",
    code: `For every ε > 0, there exists
a δ > 0 such that:
|f(x) - L| < ε
whenever
0 < |x - a| < δ`,
    after: 'In simpler terms: as x gets close to a, f(x) gets close to L. The ε and δ are just ways to measure "how close."',
  },
  {
    role: "user",
    text: "That makes more sense! Can you give me a practice problem?",
  },
  {
    role: "ai",
    text: "Sure! Try this: Find the limit as x → 3 of (x² - 4x)(x - 3). Hint: try factoring the numerator! Let me know your answer and I'll check it. 🎯",
  },
];

const prompts = [
  "Explain with a graph",
  "Give me another problem",
  "Quiz me on limits",
  "Summarize the key points",
];

export default function AITutor() {
  return (
    <div className="flex h-screen bg-[#F8F9FA] font-sans">
      {/* Sidebar */}
      <aside className="w-[300px] shrink-0 bg-surface border-r border-border flex flex-col">
        <div className="p-4 flex items-center justify-between border-b border-border">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-lg font-bold text-text">AI Tutor</span>
          </div>
          <button className="flex items-center gap-1 text-primary text-sm font-medium hover:underline">
            <Plus className="w-4 h-4" /> New Chat
          </button>
        </div>

        <div className="p-3">
          <div className="flex items-center gap-2 bg-bg rounded-lg px-3 py-2">
            <Search className="w-4 h-4 text-text-muted" />
            <span className="text-sm text-text-muted">Search conversations...</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {conversations.map((c) => (
            <div
              key={c.title}
              className={`px-4 py-3 cursor-pointer border-l-2 ${
                c.active
                  ? "bg-primary/5 border-primary"
                  : "border-transparent hover:bg-bg"
              }`}
            >
              <p className="text-sm font-medium text-text">{c.title}</p>
              <p className="text-xs text-text-secondary truncate mt-0.5">{c.preview}</p>
              <p className="text-[11px] text-text-muted mt-0.5">{c.time}</p>
            </div>
          ))}
        </div>

        <div className="p-3 border-t border-border">
          <Link to="/dashboard" className="text-xs text-primary hover:underline">← Back to Dashboard</Link>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col bg-[#F8F9FA]">
        {/* Top Bar */}
        <div className="px-6 py-4 bg-surface border-b border-border flex items-center justify-between">
          <h1 className="text-base font-semibold text-text">Calculus Help</h1>
          <div className="flex gap-2">
            <span className="text-xs text-text-muted">🔖</span>
            <span className="text-xs text-text-muted">⋯</span>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-4">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[70%] rounded-xl p-4 ${
                  m.role === "user"
                    ? "bg-primary text-white"
                    : "bg-surface border border-border"
                }`}
              >
                <p className={`text-sm ${m.role === "user" ? "text-white" : "text-text-secondary"}`}>
                  {m.text}
                </p>
                {m.code && (
                  <pre className="mt-3 bg-[#1E1E2E] text-gray-300 rounded-lg p-4 text-xs font-mono overflow-x-auto">
                    {m.code}
                  </pre>
                )}
                {m.after && (
                  <p className="text-sm text-text-secondary mt-3">{m.after}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Suggested Prompts */}
        <div className="px-6 flex flex-wrap gap-2 pb-3">
          {prompts.map((p) => (
            <span
              key={p}
              className="text-xs border border-border rounded-full px-4 py-1.5 text-text-secondary hover:bg-border/50 cursor-pointer"
            >
              {p}
            </span>
          ))}
        </div>

        {/* Input Bar */}
        <div className="px-6 pb-5 flex items-center gap-3">
          <Paperclip className="w-5 h-5 text-text-muted cursor-pointer" />
          <input
            className="flex-1 text-sm border border-border rounded-xl px-4 py-3 outline-none focus:border-primary bg-surface"
            placeholder="Type your message..."
          />
          <button className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center hover:bg-primary-dark">
            <Send className="w-5 h-5 text-white" />
          </button>
        </div>
      </main>
    </div>
  );
}
