import { BookOpen, Eraser, Gamepad2, House, Layers, LayoutGrid, LogOut, Monitor, Settings, ShieldCheck, Users } from "lucide-react";
import type { View } from "@/lib/data";
import { cn } from "./ui";

const menu: { id: View; label: string; icon: typeof House }[] = [
  { id: "beranda", label: "Beranda", icon: House },
  { id: "live", label: "Layar Live", icon: LayoutGrid },
  { id: "akun", label: "Akun Roblox", icon: Users },
  { id: "tim", label: "Tim Akun", icon: Layers },
  { id: "afk", label: "Jaga AFK", icon: ShieldCheck },
  { id: "pengaturan", label: "Pengaturan", icon: Settings },
];

type Props = {
  view: View;
  setView: (v: View) => void;
  running: number;
  total: number;
  ramMb: number;
  onTrimRam: () => void;
};

export function Sidebar({ view, setView, running, total, ramMb, onTrimRam }: Props) {
  const ramPct = Math.min(100, Math.round((ramMb / 16384) * 100));
  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="flex items-center gap-3 px-6 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-sm shadow-emerald-500/30">
          <Gamepad2 size={20} />
        </div>
        <div>
          <p className="font-semibold leading-tight text-slate-900">RoMulti</p>
          <p className="text-xs text-slate-400">Multi akun, AFK 24 jam</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {menu.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setView(id)}
            className={cn(
              "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
              view === id ? "bg-emerald-50 text-emerald-700" : "text-slate-500 hover:bg-slate-50 hover:text-slate-800",
            )}
          >
            <Icon size={18} />
            <span className="flex-1 text-left">{label}</span>
            {id === "live" && running > 0 && (
              <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[11px] font-semibold text-white">{running}</span>
            )}
          </button>
        ))}
      </nav>

      <div className="m-3 space-y-3 rounded-2xl bg-slate-50 p-4">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <Monitor size={14} /> Kondisi PC
        </div>
        <div className="space-y-1 text-xs">
          <div className="flex justify-between text-slate-500">
            <span>Akun jalan</span>
            <span className="font-semibold text-slate-800">{running} / {total}</span>
          </div>
          <div className="flex justify-between text-slate-500">
            <span>RAM Roblox</span>
            <span className="font-semibold text-slate-800">{ramMb} MB</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${ramPct}%` }} />
          </div>
        </div>
        <button
          onClick={onTrimRam}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white py-2 text-xs font-medium text-slate-600 hover:bg-slate-100"
        >
          <Eraser size={14} /> Bersihkan RAM
        </button>
      </div>

      <div className="flex items-center gap-2 border-t border-slate-100 px-4 py-3 text-sm">
        <BookOpen size={16} className="text-slate-400" />
        <span className="flex-1 text-slate-500">Panduan</span>
        <button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100" aria-label="Keluar">
          <LogOut size={16} />
        </button>
      </div>
    </aside>
  );
}
