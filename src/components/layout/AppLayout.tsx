import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

export function AppLayout() {
  return (
    <div className="min-h-screen bg-black/5">
      <div className="mx-auto max-w-6xl p-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[220px_1fr]">
          <Sidebar />
          
          <div className="space-y-4 min-w-0">
            <Topbar />
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}