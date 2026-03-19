import { NavLink } from "react-router-dom";
import {
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  Sparkles,
  FileText,
  BarChart3,
  Settings,
} from "lucide-react";

const navItems = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/course", icon: BookOpen, label: "My Courses" },
  { to: "/tutor", icon: Sparkles, label: "AI Tutor" },
  { to: "/admin", icon: FileText, label: "Admin" },
  { to: "#", icon: BarChart3, label: "Grades" },
  { to: "#", icon: Settings, label: "Settings" },
];

export default function StudentSidebar() {
  return (
    <aside className="w-[260px] shrink-0 bg-[#F8F9FA] border-r border-border flex flex-col p-4 pt-6">
      <div className="flex items-center gap-2 pb-6">
        <GraduationCap className="w-6 h-6 text-primary" />
        <span className="text-xl font-bold text-primary">Nura</span>
      </div>
      <nav className="flex flex-col gap-1">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-primary text-white"
                  : "text-text-secondary hover:bg-border/50"
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
