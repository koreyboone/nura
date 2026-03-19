import { NavLink } from "react-router-dom";
import {
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  Users,
  BarChart3,
  MessageSquare,
  Settings,
} from "lucide-react";

const navItems = [
  { to: "/admin", icon: LayoutDashboard, label: "Overview" },
  { to: "/course", icon: BookOpen, label: "Courses" },
  { to: "#", icon: Users, label: "Students" },
  { to: "#", icon: BarChart3, label: "AI Analytics" },
  { to: "#", icon: MessageSquare, label: "Content" },
  { to: "#", icon: Settings, label: "Settings" },
];

export default function AdminSidebar() {
  return (
    <aside className="w-[260px] shrink-0 bg-sidebar-dark flex flex-col justify-between p-4 pt-6">
      <div>
        <div className="flex items-center gap-2 pb-6">
          <GraduationCap className="w-6 h-6 text-white" />
          <span className="text-xl font-bold text-white">Nura</span>
          <span className="text-[10px] bg-primary text-white px-2 py-0.5 rounded-full ml-1">
            Admin
          </span>
        </div>
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-gray-400 hover:bg-white/5 hover:text-gray-200"
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-3 p-3">
        <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white text-sm font-bold">
          JD
        </div>
        <div>
          <p className="text-white text-sm font-medium">Dr. James Davis</p>
          <p className="text-gray-500 text-xs">Admin</p>
        </div>
      </div>
    </aside>
  );
}
