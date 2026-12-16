import { Activity, Clock, Cpu, Link, MemoryStick, Pencil, Play, RotateCw, Square, Trash2, Users } from "lucide-react";
import type { Account, Game, LogItem } from "@/lib/data";
import { formatNumber, games } from "@/lib/data";
import { Avatar, Button, Card, PageHeader, StatusBadge, cn } from "../ui";

type Props = {
  accounts: Account[];
  game: Game;
  setGameId: (id: number) => void;
  selected: number[];
  toggleSelect: (id: number) => void;
  selectAll: (on: boolean) => void;
  launch: (id: number) => void;
  stop: (id: number) => void;
  launchSelected: () => void;
  delay: number;
  setDelay: (n: number) => void;
  logs: LogItem[];
  uptime: string;
};

export function Beranda(p: Props) {
  const running = p.accounts.filter((a) => a.status === "ingame").length;
  const ram = p.accounts.reduce((s, a) => s + a.ramMb, 0);
  const stats = [
    { label: "Akun dalam game", value: `${running}/${p.accounts.length}`, icon: Users, tint: "bg-emerald-50 text-emerald-600" },
    { label: "RAM Roblox", value: `${formatNumber(ram)} MB`, icon: MemoryStick, tint: "bg-sky-50 text-sky-600" },
    { label: "CPU", value: `${Math.min(95, running * 6 + 4)}%`, icon: Cpu, tint: "bg-violet-50 text-violet-600" },
    { label: "Lama AFK", value: p.uptime, icon: Clock, tint: "bg-amber-50 text-amber-600" },
  ];
  const allSelected = p.selected.length === p.accounts.length;

  return (
    <div className="pb-28">
      <PageHeader title="Beranda" desc="Pilih game, centang akun, lalu tekan Mulai. Semua akun akan AFK otomatis." />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, tint }) => (
          <Card key={label} className="p-5">
            <div className={cn("mb-3 flex h-9 w-9 items-center justify-center rounded-xl", tint)}>
              <Icon size={18} />
            </div>
            <p className="text-2xl font-semibold text-slate-900">{value}</p>
            <p className="text-xs text-slate-500">{label}</p>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card className="p-5 xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">Game tujuan</h2>
            <span className="text-xs text-slate-400">Client: Roblox (Windows) · terdeteksi</span>
          </div>
          <div className="flex gap-4">
            <div className={cn("h-24 w-24 shrink-0 rounded-2xl bg-gradient-to-br", p.game.gradient)} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-lg font-semibold text-slate-900">{p.game.name}</p>
              <p className="text-sm text-slate-500">oleh {p.game.creator} · Maks {p.game.maxPlayers} pemain</p>
              <div className="mt-2 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-medium text-emerald-700">{formatNumber(p.game.playing)} bermain</span>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-slate-500">{p.game.placeId}</span>
              </div>
            </div>
          </div>
          <div className="mt-4 flex gap-2 overflow-x-auto">
            {games.map((g) => (
              <button
                key={g.id}
                onClick={() => p.setGameId(g.id)}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition",
                  g.id === p.game.id ? "border-emerald-300 bg-emerald-50 text-emerald-700" : "border-slate-200 text-slate-600 hover:bg-slate-50",
                )}
              >
                <span className={cn("h-5 w-5 rounded-md bg-gradient-to-br", g.gradient)} />
                {g.name}
              </button>
            ))}
            <button className="flex shrink-0 items-center gap-2 rounded-xl border border-dashed border-slate-300 px-3 py-2 text-xs font-medium text-slate-500 hover:bg-slate-50">
              <Link size={14} /> Tempel link / VIP server
            </button>
          </div>
        </Card>

        <Card className="p-5">
          <div className="mb-3 flex items-center gap-2">
            <Activity size={16} className="text-emerald-500" />
            <h2 className="font-semibold text-slate-900">Aktivitas</h2>
          </div>
          <ul className="max-h-56 space-y-3 overflow-y-auto pr-1 text-sm">
            {p.logs.length === 0 && <li className="text-slate-400">Belum ada aktivitas.</li>}
            {p.logs.map((l) => (
              <li key={l.id} className="flex gap-3">
                <span
                  className={cn(
                    "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                    l.tone === "ok" ? "bg-emerald-500" : l.tone === "warn" ? "bg-rose-500" : "bg-sky-400",
                  )}
                />
                <div className="min-w-0">
                  <p className="text-slate-700">{l.text}</p>
                  <p className="text-xs text-slate-400">{l.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-8 mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Akun Roblox kamu</h2>
        <Button variant="ghost" onClick={() => p.selectAll(!allSelected)}>
          {allSelected ? "Batal pilih" : "Pilih semua"}
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {p.accounts.map((a) => {
          const checked = p.selected.includes(a.id);
          const active = a.status === "ingame" || a.status === "launching";
          return (
            <Card key={a.id} className={cn("p-4 transition", checked && "border-emerald-300 ring-4 ring-emerald-50")}>
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => p.toggleSelect(a.id)}
                  className="mt-1 h-4 w-4 accent-emerald-500"
                />
                <Avatar account={a} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-slate-900">{a.display}</p>
                  <p className="truncate text-sm text-slate-500">@{a.username}</p>
                </div>
                <StatusBadge status={a.status} />
              </div>
              <div className="mt-3 flex gap-2 text-xs text-slate-500">
                <span className="rounded-lg bg-slate-50 px-2 py-1">R$ {formatNumber(a.robux)}</span>
                {a.ramMb > 0 && <span className="rounded-lg bg-slate-50 px-2 py-1">{a.ramMb} MB</span>}
              </div>
              <div className="mt-4 flex items-center gap-1">
                {active ? (
                  <Button variant="danger" className="flex-1" onClick={() => p.stop(a.id)}>
                    <Square size={14} /> Stop
                  </Button>
                ) : (
                  <Button className="flex-1" onClick={() => p.launch(a.id)}>
                    <Play size={14} /> Main
                  </Button>
                )}
                <Button variant="ghost" className="px-2.5" aria-label="Rejoin" onClick={() => p.launch(a.id)}>
                  <RotateCw size={16} />
                </Button>
                <Button variant="ghost" className="px-2.5" aria-label="Edit">
                  <Pencil size={16} />
                </Button>
                <Button variant="ghost" className="px-2.5" aria-label="Hapus">
                  <Trash2 size={16} />
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="fixed right-8 bottom-6 left-72 z-10">
        <div className="mx-auto flex max-w-4xl items-center gap-4 rounded-2xl border border-slate-200 bg-white/95 px-5 py-3 shadow-lg shadow-slate-200/60 backdrop-blur">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-slate-900">{p.selected.length} akun dipilih</p>
            <p className="truncate text-xs text-slate-500">{p.game.name}</p>
          </div>
          <label className="flex items-center gap-2 text-xs text-slate-500">
            Jeda
            <input
              type="number"
              min={1}
              value={p.delay}
              onChange={(e) => p.setDelay(Math.max(1, Number(e.target.value)))}
              className="w-14 rounded-lg border border-slate-200 px-2 py-1.5 text-center text-sm text-slate-800 outline-none focus:border-emerald-300"
            />
            dtk
          </label>
          <Button onClick={p.launchSelected} disabled={p.selected.length === 0}>
            <Play size={16} /> Mulai {p.selected.length} Akun
          </Button>
        </div>
      </div>
    </div>
  );
}
