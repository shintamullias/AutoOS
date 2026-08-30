import { NavLink, Route, Routes } from "react-router-dom";
import { LayoutGrid, Sparkles, Radio, LineChart } from "lucide-react";
import Overview from "./pages/Overview";
import ContentStudio from "./pages/ContentStudio";
import Network from "./pages/Network";
import Analytics from "./pages/Analytics";

const NAV = [
  { to: "/", label: "Overview", icon: LayoutGrid, end: true },
  { to: "/studio", label: "Content Studio", icon: Sparkles, end: false },
  { to: "/network", label: "Network", icon: Radio, end: false },
  { to: "/analytics", label: "Analytics", icon: LineChart, end: false },
];

function BroadcastMark() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
      <circle cx="13" cy="13" r="3.2" fill="#5B4BFF" />
      <path d="M8.2 8.2a6.8 6.8 0 000 9.6M17.8 8.2a6.8 6.8 0 010 9.6" stroke="#5B4BFF" strokeWidth="1.6" strokeLinecap="round" opacity=".7" />
      <path d="M5.4 5.4a10.7 10.7 0 000 15.2M20.6 5.4a10.7 10.7 0 010 15.2" stroke="#5B4BFF" strokeWidth="1.4" strokeLinecap="round" opacity=".35" />
    </svg>
  );
}

export default function App() {
  return (
    <div className="min-h-full md:flex">
      {/* Sidebar (desktop) */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 border-r border-line bg-surface">
        <div className="flex items-center gap-2.5 px-5 h-16 border-b border-line">
          <BroadcastMark />
          <div className="leading-none">
            <div className="font-display font-bold text-[15px] tracking-tight">Growth OS</div>
            <div className="text-[11px] text-muted mt-0.5">Content distribution</div>
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  isActive ? "bg-accent-soft text-accent" : "text-muted hover:bg-canvas hover:text-ink"
                }`
              }
            >
              <n.icon className="h-[18px] w-[18px]" />
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 text-[11px] text-muted border-t border-line">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-ch-whatsapp mr-1.5 align-middle" />
          Aset milik sendiri · aman SEO
        </div>
      </aside>

      {/* Main */}
      <div className="md:pl-64 flex-1 min-h-full flex flex-col">
        {/* Mobile top bar */}
        <header className="md:hidden flex items-center gap-2 h-14 px-4 border-b border-line bg-surface sticky top-0 z-20">
          <BroadcastMark />
          <span className="font-display font-bold text-[15px]">Growth OS</span>
        </header>

        <main className="flex-1 px-4 md:px-8 py-6 pb-24 md:pb-10 max-w-6xl w-full mx-auto">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/studio" element={<ContentStudio />} />
            <Route path="/network" element={<Network />} />
            <Route path="/analytics" element={<Analytics />} />
          </Routes>
        </main>
      </div>

      {/* Bottom nav (mobile) */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-20 bg-surface border-t border-line grid grid-cols-4">
        {NAV.map((n) => (
          <NavLink
            key={n.to}
            to={n.to}
            end={n.end}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium ${
                isActive ? "text-accent" : "text-muted"
              }`
            }
          >
            <n.icon className="h-5 w-5" />
            {n.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
