import StudentSidebar from "../components/StudentSidebar";
import { Bell, Sparkles } from "lucide-react";

const stats = [
  { label: "Courses in Progress", value: "4", sub: "+2 this month" },
  { label: "Completed", value: "12", sub: "+3 this semester" },
  { label: "Current Streak", value: "7 days 🔥", sub: "Personal best!" },
  { label: "GPA", value: "3.8", sub: "Top 15%" },
];

const courses = [
  { title: "Introduction to Machine Learning", instructor: "Dr. Chen", progress: 65, color: "bg-primary" },
  { title: "Creative Writing Workshop", instructor: "Prof. Adams", progress: 41, color: "bg-success" },
  { title: "Data Structures & Algorithms", instructor: "Dr. Patel", progress: 85, color: "bg-warning" },
];

const deadlines = [
  { title: "ML Assignment 3", desc: "Machine Learning • 15 marks", badge: "Tomorrow", badgeColor: "bg-red-100 text-red-600" },
  { title: "Essay Draft", desc: "Creative Writing • 30 marks", badge: "Dec 15", badgeColor: "bg-amber-100 text-amber-600" },
  { title: "Lab Report", desc: "Data Structures & Algorithms", badge: "Dec 18", badgeColor: "bg-green-100 text-green-600" },
];

export default function StudentDashboard() {
  return (
    <div className="flex h-screen bg-bg font-sans">
      <StudentSidebar />
      <main className="flex-1 overflow-y-auto p-8 flex flex-col gap-6">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-text">Welcome back, Sarah 👋</h1>
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-text-secondary" />
            <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">S</div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-surface rounded-xl p-5 border border-border">
              <p className="text-xs text-text-secondary mb-1">{s.label}</p>
              <p className="text-2xl font-bold text-text">{s.value}</p>
              <p className="text-xs text-success mt-1">{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Continue Learning */}
        <div>
          <h2 className="text-lg font-semibold text-text mb-4">Continue Learning</h2>
          <div className="grid grid-cols-3 gap-4">
            {courses.map((c) => (
              <div key={c.title} className="bg-surface rounded-xl overflow-hidden border border-border">
                <div className={`${c.color} h-28 flex items-center justify-center`}>
                  <span className="text-white/80 text-3xl">📚</span>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-text">{c.title}</h3>
                  <p className="text-xs text-text-secondary mt-1">{c.instructor}</p>
                  <div className="mt-3 bg-border rounded-full h-2">
                    <div className={`${c.color} h-2 rounded-full`} style={{ width: `${c.progress}%` }} />
                  </div>
                  <p className="text-xs text-text-secondary mt-1">{c.progress}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div>
          <h2 className="text-lg font-semibold text-text mb-4">Upcoming Deadlines</h2>
          <div className="bg-surface rounded-xl border border-border divide-y divide-border">
            {deadlines.map((d) => (
              <div key={d.title} className="flex items-center justify-between p-4">
                <div>
                  <p className="text-sm font-medium text-text">{d.title}</p>
                  <p className="text-xs text-text-secondary">{d.desc}</p>
                </div>
                <span className={`text-xs font-medium px-3 py-1 rounded-full ${d.badgeColor}`}>{d.badge}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Floating AI Button */}
        <button className="fixed bottom-6 right-6 w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-lg hover:bg-primary-dark transition-colors">
          <Sparkles className="w-6 h-6 text-white" />
        </button>
      </main>
    </div>
  );
}
