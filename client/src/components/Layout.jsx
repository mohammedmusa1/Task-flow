import { SidebarProvider, useSidebar } from "../context/SidebarContext";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

// App shell: sidebar (mega-menu nav) + top navbar + main content area.
function Shell() {
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  return (
    <div className="flex min-h-screen bg-devops-dark">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <div
        className={`${
          sidebarOpen ? "fixed inset-y-0 left-0 z-40 md:static md:translate-x-0" : "translate-x-[-100%] md:translate-x-0"
        } transition-transform duration-300 ease-out`}
      >
        <Sidebar />
      </div>
      <div className="flex min-h-screen flex-1 flex-col">
        <Navbar />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

import { Outlet } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <SidebarProvider>
      <Shell>
        {children}
      </Shell>
    </SidebarProvider>
  );
}
