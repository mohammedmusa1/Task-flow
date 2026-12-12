import { useSidebar } from "../context/SidebarContext";

// Top navbar with dev branding + toggle + notification indicator
export default function Navbar() {
  const { setSidebarOpen } = useSidebar();

  return (
    <header
      className="flex items-center justify-between gap-4 px-4 py-3 border-b border-white/10 bg-devops-panel/80 sticky top-0 z-50"
    >
      <button
        onClick={() => setSidebarOpen(true)}
        className="md:hidden flex items-center gap-2 text-white"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M3 6h18v2H3V6Zm0 5h18v2H3v-2Zm0 5h18v2H3v-2Z" />
        </svg>
        <span className="text-sm font-medium text-slate-300">Menu</span>
      </button>

      <h1 className="text-xl font-extrabold tracking-tight text-white">
        DevOps Dashboard
      </h1>

      <div className="flex items-center gap-3">
        {/* Notification bell */}
        <button
          aria-label="Notifications"
          className="relative flex text-slate-400 hover:text-white"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2c5.52 0 10 4.48 10 10s-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2Zm.99 5.49-3.03 3.03L15.38 9.96l-1.88 1.88L12 14.23l-3.31 3.32 1.88 1.88L7.96 18.04l-1.88 1.88L5 15.76l3.31-3.32L2.97 12l1.88-1.88L7.04 7.96l1.88-1.88L12 5.77l4.25 4.25l1.88-1.88L18.04 2l-1.88 1.88L15.38 5.04l1.88 1.88l1.88-1.88L12 12.36l4.96 4.96Zm0-6.48c-4.41 0-8 3.59-8 8s3.59 8 8 8 8-3.59 8-8-3.59-8-8-8Z" />
          </svg>
          <span className="absolute -top-1 right-1 w-3 h-3 rounded-full bg-devops-accent/90 flex items-center justify-center text-xs font-bold text-white">
            2
          </span>
        </button>

        {/* User avatar */}
        <div className="h-8 w-8 rounded-full bg-gray-700 flex items-center justify-center font-medium text-xs text-white">
          UA
        </div>
      </div>
    </header>
  );
}
