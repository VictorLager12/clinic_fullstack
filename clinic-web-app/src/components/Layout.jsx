import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

function Layout() {
  const [isMinimized, setIsMinimized] = useState(false);

  return (
    <div className="flex min-h-screen">
      <aside className={isMinimized
        ? "sticky top-0 h-screen w-16 shrink-0 bg-slate-900 p-3 text-white transition-all"
        : "sticky top-0 h-screen w-44 shrink-0 bg-slate-900 p-3 text-white transition-all md:w-60"}>
        <div className={isMinimized
          ? "flex min-h-10 items-center justify-center"
          : "flex min-h-10 items-center justify-between"}>
          {!isMinimized && <span className="pl-2 text-lg font-bold">Clinic</span>}
          <button
            className="flex size-9 items-center justify-center rounded-lg bg-transparent text-2xl text-white hover:bg-slate-700"
            type="button"
            onClick={() => setIsMinimized(!isMinimized)}
            aria-label={isMinimized ? "Maximize side panel" : "Minimize side panel"}
            title={isMinimized ? "Maximize" : "Minimize"}
          >
            {isMinimized ? "»" : "«"}
          </button>
        </div>
        {!isMinimized && (
          <nav className="mt-3 flex flex-col gap-1.5" aria-label="Main navigation">
            <NavLink to="/patient" className={({ isActive }) =>
              `rounded-lg px-3 py-2.5 text-slate-100 no-underline hover:bg-slate-700 hover:text-white ${isActive ? "bg-slate-700 text-white" : ""}`}>
              Patient
            </NavLink>
            <NavLink to="/doctor" className={({ isActive }) =>
              `rounded-lg px-3 py-2.5 text-slate-100 no-underline hover:bg-slate-700 hover:text-white ${isActive ? "bg-slate-700 text-white" : ""}`}>
              Doctor
            </NavLink>
            <NavLink to="/appointment" className={({ isActive }) =>
              `rounded-lg px-3 py-2.5 text-slate-100 no-underline hover:bg-slate-700 hover:text-white ${isActive ? "bg-slate-700 text-white" : ""}`}>
              Appointment
            </NavLink>
            <NavLink to="/office" className={({ isActive }) =>
              `rounded-lg px-3 py-2.5 text-slate-100 no-underline hover:bg-slate-700 hover:text-white ${isActive ? "bg-slate-700 text-white" : ""}`}>
              Office
            </NavLink>
          </nav>
        )}
      </aside>
      <main className="flex min-w-0 flex-1 justify-center px-4 py-6 md:px-10 md:py-8">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
