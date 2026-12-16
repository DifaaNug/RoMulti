import { Gauge, LayoutGrid, Layers, Settings, ShieldCheck, Users } from "lucide-react";
import type { View } from "@/lib/data";
import { Kbd, cn } from "./ui";

export const menu: { id: View; label: string; icon: typeof Gauge }[] = [
  { id: "beranda", label: "Sesi", icon: Gauge },
  { id: "live", label: "Layar Live", icon: LayoutGrid },
  { id: "akun", label: "Akun", icon: Users },
  { id: "tim", label: "Tim", icon: Layers },
  { id: "afk", label: "Jaga AFK", icon: ShieldCheck },
  { id: "pengaturan", label: "Pengaturan", icon: Settings },
];

type Props = { view: View; setView: (v: View) => void; running: number; total: number; ramMb: number; onTrimRam: () => void };

function Meter({ label, value, pct }: { label: string; value: string; pct: number }) {
  return (
    <div>
      <div className="flex justify-between text-[11px]">
        <span className="text-zinc-500">{label}</span>
        <span className="font-mono text-zinc-800">{value}</span>
      </div>
      <div className="mt-1 flex gap-[2px]">
        {Array.from({ length: 20 }, (_, i) => (
          <span key={i} className={cn("h-1.5 flex-1 rounded-[1px]", i < Math.round(pct / 5) ? (pct > 80 ? "bg-brand" : "bg-zinc-800") : "bg-zinc-200")} />
        ))}
      </div>
    </div>
  );
}

export function Sidebar({ view, setView, running, total, ramMb, onTrimRam }: Props) {
  return (
    <aside className="flex w-[208px] shrink-0 flex-col border-r border-zinc-200 bg-zinc-50/60">
      <div className="flex h-11 items-center gap-2 border-b border-zinc-200 px-4">
        <span className="h-3.5 w-3.5 rotate-12 rounded-[2px] bg-brand" />
        <span className="text-[14px] font-semibold tracking-tight">romulti</span>
        <span className="ml-auto font-mono text-[10px] text-zinc-400">v0.1</span>
      </div>

      <nav className="flex-1 space-y-px p-2">
        {menu.map(({ id, label, icon: Icon }, i) => (
          <button
            key={id}
            onClick={() => setView(id)}
            className={cn(
              "group flex h-8 w-full items-center gap-2.5 rounded-[5px] px-2 text-[13px] transition-colors",
              view === id ? "bg-white font-medium text-zinc-900 ring-1 ring-zinc-200" : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900",
            )}
          >
            <Icon size={15} strokeWidth={1.75} className={view === id ? "text-brand" : "text-zinc-400"} />
            <span className="flex-1 text-left">{label}</span>
            {id === "live" && running > 0 ? (
              <span className="font-mono text-[11px] text-brand">{running}</span>
            ) : (
              <span className="opacity-0 group-hover:opacity-100"><Kbd>{i + 1}</Kbd></span>
            )}
          </button>
        ))}
      </nav>

      <div className="space-y-3 border-t border-zinc-200 p-4">
        <Meter label="Sesi" value={`${running}/${total}`} pct={total ? (running / total) * 100 : 0} />
        <Meter label="RAM Roblox" value={`${ramMb} MB`} pct={(ramMb / 16384) * 100} />
        <button onClick={onTrimRam} className="text-[11px] text-zinc-500 underline decoration-zinc-300 underline-offset-2 hover:text-zinc-900">
          Bersihkan RAM
        </button>
      </div>
    </aside>
  );
}
