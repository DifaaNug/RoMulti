import { Moon, MousePointerClick, Search, ShieldCheck, UserPlus } from "lucide-react";
import type { ReactNode } from "react";
import { Button, cn } from "./ui";

type Props = {
  antiAfk: boolean;
  autoClick: boolean;
  sleepMode: boolean;
  setAntiAfk: (v: boolean) => void;
  setAutoClick: (v: boolean) => void;
  setSleepMode: (v: boolean) => void;
  onAddAccount: () => void;
};

function Chip({ on, onClick, icon, label }: { on: boolean; onClick: () => void; icon: ReactNode; label: string }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition",
        on ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50",
      )}
    >
      {icon}
      {label}
      <span className={cn("h-1.5 w-1.5 rounded-full", on ? "bg-emerald-500" : "bg-slate-300")} />
    </button>
  );
}

export function Topbar(p: Props) {
  return (
    <header className="flex items-center gap-3 border-b border-slate-200 bg-white/80 px-8 py-3 backdrop-blur">
      <div className="relative max-w-md flex-1">
        <Search size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-slate-400" />
        <input
          placeholder="Tempel link game Roblox atau cari akun…"
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-300 focus:bg-white focus:ring-4 focus:ring-emerald-100"
        />
      </div>
      <div className="ml-auto flex items-center gap-2">
        <Chip on={p.antiAfk} onClick={() => p.setAntiAfk(!p.antiAfk)} icon={<ShieldCheck size={14} />} label="Anti-AFK" />
        <Chip on={p.autoClick} onClick={() => p.setAutoClick(!p.autoClick)} icon={<MousePointerClick size={14} />} label="Auto Klik" />
        <Chip on={p.sleepMode} onClick={() => p.setSleepMode(!p.sleepMode)} icon={<Moon size={14} />} label="Mode Tidur" />
        <Button onClick={p.onAddAccount} className="ml-2">
          <UserPlus size={16} /> Akun
        </Button>
      </div>
    </header>
  );
}
