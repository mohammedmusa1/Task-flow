import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Bell,
  Check,
  ChevronDown,
  LogOut,
  Menu,
  Plus,
  Trash2,
  User,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useNotifications } from "../../context/NotificationContext";
import { formatRelativeTime, getInitials } from "../../utils/formatters";
import Dropdown from "../common/Dropdown";
import Button from "../common/Button";

const ROUTE_TITLES = {
  "/": { title: "Dashboard", subtitle: "Overview of your tasks & sprint velocity" },
  "/tasks": { title: "Task Manager", subtitle: "Create, filter, sort, and track deliverables" },
  "/kanban": { title: "Kanban Board", subtitle: "Drag tasks across workflow stages" },
  "/profile": { title: "Profile & Security", subtitle: "Manage your account and credentials" },
};

export default function Navbar({ onOpenMobileNav, onQuickCreateTask }) {
  const { user, logout } = useAuth();
  const { history, unreadCount, markAllRead, clearHistory } =
    useNotifications();
  const location = useLocation();
  const navigate = useNavigate();

  const meta = ROUTE_TITLES[location.pathname] || {
    title: "TaskFlow Ops",
    subtitle: "Workspace",
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileNav}
            aria-label="Open navigation menu"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 hover:text-slate-900 md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div>
            <h1 className="text-base font-semibold text-slate-900 sm:text-lg">
              {meta.title}
            </h1>
            <p className="hidden text-xs text-slate-500 sm:block">
              {meta.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {onQuickCreateTask && (
            <Button size="sm" onClick={onQuickCreateTask}>
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">New Task</span>
            </Button>
          )}

          {/* Notifications dropdown */}
          <Dropdown
            width="w-80"
            trigger={() => (
              <button
                type="button"
                aria-label="Open notifications"
                className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold text-white">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </button>
            )}
          >
            {({ close }) => (
              <div className="p-2" onClick={(e) => e.stopPropagation()}>
                <div className="mb-2 flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="text-xs font-semibold text-slate-900">
                    Notifications
                  </span>
                  <div className="flex items-center gap-2">
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={markAllRead}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-indigo-600 hover:text-indigo-700"
                      >
                        <Check className="h-3 w-3" />
                        Mark read
                      </button>
                    )}
                    {history.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          clearHistory();
                          close();
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-slate-600"
                      >
                        <Trash2 className="h-3 w-3" />
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                {history.length === 0 ? (
                  <p className="py-6 text-center text-xs text-slate-400">
                    No notifications in this session yet.
                  </p>
                ) : (
                  <ul className="max-h-64 space-y-1 overflow-y-auto">
                    {history.map((item) => (
                      <li
                        key={item.id}
                        className={`rounded-lg px-2.5 py-2 text-xs ${
                          item.read ? "bg-white" : "bg-indigo-50/50"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-slate-800">
                            {item.title}
                          </span>
                          <span className="shrink-0 text-[10px] text-slate-400">
                            {formatRelativeTime(item.createdAt)}
                          </span>
                        </div>
                        {item.message && (
                          <p className="mt-0.5 text-slate-500">
                            {item.message}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </Dropdown>

          {/* User dropdown */}
          <Dropdown
            width="w-56"
            trigger={() => (
              <button
                type="button"
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white py-1 pl-1.5 pr-2.5 text-left transition-colors hover:bg-slate-50"
              >
                <div
                  className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold text-white"
                  style={{ backgroundColor: user?.avatarColor || "#4f46e5" }}
                >
                  {getInitials(user?.name)}
                </div>
                <span className="hidden max-w-[120px] truncate text-xs font-medium text-slate-700 sm:block">
                  {user?.name}
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
              </button>
            )}
          >
            <div className="border-b border-slate-100 px-3 py-2">
              <p className="truncate text-xs font-semibold text-slate-900">
                {user?.name}
              </p>
              <p className="truncate text-[11px] text-slate-500">
                {user?.email}
              </p>
            </div>
            <Link
              to="/profile"
              className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <User className="h-3.5 w-3.5 text-slate-400" />
              Account Profile
            </Link>
            <button
              type="button"
              onClick={async () => {
                await logout();
                navigate("/login");
              }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </Dropdown>
        </div>
      </div>
    </header>
  );
}
