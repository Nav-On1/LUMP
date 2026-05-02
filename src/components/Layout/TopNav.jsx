import { useState, useEffect, useRef } from "react";
import {
  LayoutDashboard,
  Newspaper,
  FolderKanban,
  FileText,
  Briefcase,
  StickyNote,
  Map,
  Bell,
  User,
  Crown,
  ChevronDown,
  Sun,
  Moon
} from "lucide-react";
import { motion } from "framer-motion";

const menuItems = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "news", label: "News", icon: Newspaper },
  { key: "projects", label: "Projects", icon: FolderKanban },
  { key: "resume", label: "Resume", icon: FileText },
  { key: "portfolio", label: "Portfolio", icon: Briefcase },
  { key: "notes", label: "Notes", icon: StickyNote },
  { key: "roadmap", label: "Roadmap", icon: Map },
  { key: "Csearch", label: "Search", icon: Map }
];

export default function TopNav({ userProfile, setCurrentView, onLogout }) {
  const [active, setActive] = useState("dashboard");
  const [hovered, setHovered] = useState(null);
  const [dropdown, setDropdown] = useState(false);
  const [dark, setDark] = useState(false);

  const containerRef = useRef(null);
  const itemRefs = useRef({});

  useEffect(() => {
    const saved = localStorage.getItem("activeTab");
    if (saved) setActive(saved);

    const theme = localStorage.getItem("theme");
    if (theme === "dark") setDark(true);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const go = (key) => {
    setActive(key);
    setCurrentView(key);
    localStorage.setItem("activeTab", key);
  };

  const getPosition = (key) => {
    const el = itemRefs.current[key];
    if (!el) return { left: 0, width: 0 };
    return {
      left: el.offsetLeft,
      width: el.offsetWidth
    };
  };

  const activePos = getPosition(active);
  const hoverPos = hovered ? getPosition(hovered) : null;

  return (
    <header className="w-full sticky top-0 z-50 backdrop-blur-xl bg-white/70 dark:bg-slate-900/70 border-b border-white/20 dark:border-slate-700 shadow-sm">
      <div className="px-6 py-3 flex items-center justify-between">

        {/* LOGO */}
        <div className="font-bold text-xl text-indigo-600">
          LUMP
        </div>

        {/* MENU */}
        <div
          ref={containerRef}
          className="relative hidden md:flex items-center gap-2 px-3 py-2 rounded-full bg-white/40 dark:bg-slate-800/40 backdrop-blur-lg border border-white/30"
        >
          {/* Active Sliding Indicator */}
          <motion.div
            className="absolute top-0 bottom-0 rounded-full bg-indigo-500/10"
            animate={{
              left: activePos.left,
              width: activePos.width
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />

          {/* Hover Underline */}
          {hoverPos && (
            <motion.div
              className="absolute bottom-0 h-[2px] bg-indigo-500 rounded"
              animate={{
                left: hoverPos.left,
                width: hoverPos.width
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.key}
                ref={(el) => (itemRefs.current[item.key] = el)}
                onClick={() => go(item.key)}
                onMouseEnter={() => setHovered(item.key)}
                onMouseLeave={() => setHovered(null)}
                className={`relative z-10 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition
                  ${
                    active === item.key
                      ? "text-indigo-600"
                      : "text-slate-600 dark:text-slate-300 hover:text-indigo-500"
                  }`}
              >
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">

          {/* Theme Toggle */}
          <button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Notifications */}
          <div className="relative">
            <Bell className="text-slate-600 dark:text-slate-300" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          </div>

          {/* PROFILE */}
          <div className="relative">
            <button
              onClick={() => setDropdown(!dropdown)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/50 dark:bg-slate-800/50 backdrop-blur-md border border-white/30"
            >
              <User size={16} />
              <span className="text-sm">{userProfile?.name}</span>
              <ChevronDown size={16} />
              {userProfile?.role === "Premium" && (
                <Crown className="text-yellow-500" size={14} />
              )}
            </button>

            {/* DROPDOWN */}
            {dropdown && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden"
              >
                <button className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700">
                  Profile
                </button>
                <button className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700">
                  Settings
                </button>
                <button
                  onClick={onLogout}
                  className="w-full text-left px-4 py-2 text-red-500 hover:bg-red-50"
                >
                  Logout
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}