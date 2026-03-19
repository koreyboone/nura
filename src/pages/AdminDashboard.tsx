import AdminSidebar from "../components/AdminSidebar";
import {
  Users,
  CheckCircle,
  Sparkles,
  DollarSign,
  Plus,
  UserPlus,
  FileText,
  Download,
  ChevronRight,
} from "lucide-react";

const stats = [
  { label: "Today's Interactions", value: "24", icon: Users, iconBg: "bg-blue-100", iconColor: "text-blue-600" },
  { label: "Completion Rate", value: "78%", icon: CheckCircle, iconBg: "bg-green-100", iconColor: "text-green-600" },
  { label: "Avg AI Sessions", value: "3.2/student", icon: Sparkles, iconBg: "bg-purple-100", iconColor: "text-purple-600" },
  { label: "Revenue", value: "$12,450", icon: DollarSign, iconBg: "bg-amber-100", iconColor: "text-amber-600" },
];

const quickActions = [
  { icon: Plus, label: "Add New Course" },
  { icon: UserPlus, label: "Invite Students" },
  { icon: FileText, label: "Review AI Logs" },
  { icon: Download, label: "Export Reports" },
];

const interactions = [
  { student: "Sarah Chen", topic: "Neural Networks", rating: "4.9", time: "15 min ago" },
  { student: "Alex Kim", topic: "Calculus Limits", rating: "4.7", time: "25 min ago" },
  { student: "Maria Garcia", topic: "Essay Structure", rating: "5.0", time: "1 hour ago" },
  { student: "James Wilson", topic: "Python Functions", rating: "4.5", time: "1 hour ago" },
];

export default function AdminDashboard() {
  return (
    <div className="flex h-screen bg-bg font-sans">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto p-8 flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-text">Dashboard Overview</h1>
          <button className="flex items-center gap-2 bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-primary-dark">
            <Plus className="w-4 h-4" /> Create Course
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-surface rounded-xl p-5 border border-border flex items-start justify-between">
              <div>
                <p className="text-xs text-text-secondary">{s.label}</p>
                <p className="text-2xl font-bold text-text mt-1">{s.value}</p>
              </div>
              <div className={`w-10 h-10 ${s.iconBg} rounded-full flex items-center justify-center`}>
                <s.icon className={`w-5 h-5 ${s.iconColor}`} />
              </div>
            </div>
          ))}
        </div>

        {/* Two Column */}
        <div className="grid grid-cols-2 gap-4">
          {/* Chart Placeholder */}
          <div className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-base font-semibold text-text">Student Engagement</h2>
            <p className="text-xs text-text-secondary mb-4">Last 7 days</p>
            <div className="h-48 bg-bg rounded-lg flex items-center justify-center text-text-muted text-sm">
              📊 Chart Placeholder
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-base font-semibold text-text mb-4">Quick Actions</h2>
            <div className="flex flex-col gap-2">
              {quickActions.map((a) => (
                <button
                  key={a.label}
                  className="flex items-center justify-between px-4 py-3 border border-border rounded-lg text-sm text-text hover:bg-bg transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <a.icon className="w-4 h-4 text-text-secondary" />
                    {a.label}
                  </span>
                  <ChevronRight className="w-4 h-4 text-text-muted" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Interactions Table */}
        <div className="bg-surface rounded-xl border border-border">
          <div className="p-5 border-b border-border">
            <h2 className="text-base font-semibold text-text">Recent AI Tutor Interactions</h2>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-text-secondary">
                <th className="text-left px-5 py-3 font-medium">Student</th>
                <th className="text-left px-5 py-3 font-medium">Topic</th>
                <th className="text-left px-5 py-3 font-medium">Rating</th>
                <th className="text-left px-5 py-3 font-medium">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {interactions.map((row) => (
                <tr key={row.student} className="border-b border-border last:border-0">
                  <td className="px-5 py-3 text-text font-medium">{row.student}</td>
                  <td className="px-5 py-3 text-text-secondary">{row.topic}</td>
                  <td className="px-5 py-3 text-text">⭐ {row.rating}</td>
                  <td className="px-5 py-3 text-text-muted">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
