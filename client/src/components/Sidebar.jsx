import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import { useSidebar } from "../context/SidebarContext";

// Adapted from the free "Mega Menu" example:
// animated navigation menu with sliding indicator, spring-driven dropdown,
// and staggered column reveals.
export default function Sidebar() {
  const [openSections, setOpenSections] = useState({});
  const { setSidebarOpen } = useSidebar();

  const toggle = (key) => setOpenSections((s) => ({ ...s, [key]: !s[key] }));

  const nav = [
    {
      key: "dashboards",
      label: "Dashboards",
      items: [
        { label: "Overview", path: "/" },
      ],
    },
    {
      key: "operations",
      label: "Operations",
      items: [
        { label: "Tasks", path: "/tasks" },
      ],
    },
    {
      key: "settings",
      label: "Settings",
      items: [
        { label: "Signup", path: "/signup" },
      ],
    },
  ];

  return (
    <nav className="flex h-full w-64 flex-col border-r border-white/10 bg-devops-panel/80 p-4 backdrop-blur">
      <Link
        to="/"
        className="mb-6 text-lg font-bold tracking-tight text-white"
      >
        DevOps
      </Link>

      <ul className="space-y-1">
        {nav.map((section) => (
          <li key={section.key}>
            <button
              onClick={() => toggle(section.key)}
              className="w-full flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-all hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-devops-accent"
            >
              <span>{section.label}</span>
              <motion.span
                className="inline-block transition-transform duration-300"
                animate={{ rotate: openSections[section.key] ? 180 : 0 }}
                style={{ transformOrigin: "center" }}
              >
                ▾
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {openSections[section.key] && (
                <motion.ul
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="mt-1 pl-4 space-y-1"
                >
                  {section.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.path}
                        onClick={() => setSidebarOpen(false)}
                        className="block rounded-md px-3 py-2 text-sm text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </li>
        ))}
      </ul>
    </nav>
  );
}
