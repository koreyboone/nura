import { Link } from "react-router-dom";
import { ArrowLeft, Play, CheckCircle, Lock, Sparkles, Send } from "lucide-react";

const chapters = [
  { title: "1. What is ML?", done: true },
  { title: "2. Supervised Learning", done: true },
  { title: "3. Neural Networks", active: true },
  { title: "4. Deep Learning", locked: true },
  { title: "5. Model Evaluation", locked: true },
  { title: "6. Real-World Applications", locked: true },
];

export default function CourseView() {
  return (
    <div className="flex h-screen bg-bg font-sans">
      {/* Left Panel — Course Outline */}
      <aside className="w-[280px] shrink-0 bg-surface border-r border-border flex flex-col p-5">
        <Link to="/dashboard" className="flex items-center gap-1 text-text-secondary text-sm mb-4 hover:text-primary">
          <ArrowLeft className="w-4 h-4" /> Back to Courses
        </Link>
        <h2 className="text-base font-bold text-text leading-snug mb-1">Introduction to Machine Learning</h2>
        <p className="text-xs text-primary mb-4">65% Complete</p>
        <div className="bg-border rounded-full h-2 mb-6">
          <div className="bg-primary h-2 rounded-full" style={{ width: "65%" }} />
        </div>
        <nav className="flex flex-col gap-1">
          {chapters.map((ch) => (
            <div
              key={ch.title}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm ${
                ch.active
                  ? "bg-primary/10 text-primary font-semibold"
                  : ch.done
                  ? "text-text-secondary"
                  : "text-text-muted"
              }`}
            >
              {ch.done ? (
                <CheckCircle className="w-4 h-4 text-success" />
              ) : ch.locked ? (
                <Lock className="w-4 h-4" />
              ) : (
                <span className="w-4 h-4 rounded-full border-2 border-primary" />
              )}
              {ch.title}
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-bg p-8 flex flex-col gap-6">
        {/* Video placeholder */}
        <div className="bg-gray-900 rounded-xl h-64 flex items-center justify-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
            <Play className="w-8 h-8 text-white ml-1" />
          </div>
        </div>

        <h1 className="text-xl font-bold text-text">Chapter 3: Neural Networks</h1>

        <div className="flex flex-col gap-4">
          <p className="text-sm text-text-secondary leading-relaxed">
            Neural networks are computing systems inspired by biological neural networks. In this chapter, we'll
            explore the fundamental architecture of neural networks, including neurons, layers, activation
            functions, and how they learn through backpropagation.
          </p>
          <p className="text-sm text-text-secondary leading-relaxed">
            Key concepts covered: Perceptrons, Multi-layer networks, Activation functions (ReLU, Sigmoid, Tanh),
            Forward propagation, Backpropagation algorithm.
          </p>
        </div>

        <div className="flex items-center gap-4 mt-4">
          <button className="px-5 py-2.5 border border-border rounded-lg text-sm text-text-secondary hover:bg-border/50">
            Previous Lesson
          </button>
          <button className="px-5 py-2.5 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark">
            Mark Complete & Next
          </button>
        </div>
      </main>

      {/* Right Sidebar — AI Tutor */}
      <aside className="w-[320px] shrink-0 bg-surface border-l border-border flex flex-col">
        <div className="p-4 border-b border-border flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <span className="text-sm font-semibold text-text">AI Tutor</span>
        </div>

        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          <div className="bg-primary/10 rounded-lg p-3">
            <p className="text-sm text-text-secondary">
              Hi Sarah! 👋 I see you're on Neural Networks. Would you like me to explain any concepts?
            </p>
          </div>
          <div className="bg-primary rounded-lg p-3 self-end max-w-[85%]">
            <p className="text-sm text-white">Can you explain backpropagation simply?</p>
          </div>
          <div className="bg-primary/10 rounded-lg p-3">
            <p className="text-sm text-text-secondary">
              Think of it like a teacher grading a test. The network makes a prediction, checks how wrong it was,
              then adjusts each connection to do better next time. It starts from the output and works backward —
              hence 'back' propagation!
            </p>
          </div>
        </div>

        <div className="p-3 flex flex-wrap gap-2 border-t border-border">
          {["Explain activation functions", "Show me an example"].map((p) => (
            <span key={p} className="text-xs border border-border rounded-full px-3 py-1.5 text-text-secondary hover:bg-border/50 cursor-pointer">
              {p}
            </span>
          ))}
        </div>

        <div className="p-3 border-t border-border flex items-center gap-2">
          <input
            className="flex-1 text-sm border border-border rounded-lg px-3 py-2 outline-none focus:border-primary"
            placeholder="Ask about this lesson..."
          />
          <button className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
            <Send className="w-4 h-4 text-white" />
          </button>
        </div>
      </aside>
    </div>
  );
}
