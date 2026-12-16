import { Play, RotateCw, Square } from "lucide-react";
import type { Account, Game, LogItem } from "@/lib/data";
import { formatDuration, formatNumber, games } from "@/lib/data";
import { Button, Initials, Panel, StatusText, cn, inputCls } from "../ui";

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
  stopAll: () => void;
  delay: number;
  setDelay: (n: number) => void;
  logs: LogItem[];
  uptime: number;
  now: number;
};

export function Beranda(p: Props) {
  const running = p.accounts.filter((a) => a.status === "ingame").length;
  const ram = p.accounts.reduce((s, a) => s + a.ramMb, 0);
  const drops = p.logs.filter((l) => l.tone === "warn").length;
  const allSelected = p.accounts.length > 0 && p.selected.length === p.accounts.length;
  const metrics = [
    { label: "Dalam game", value: `${running}`, unit: `/ ${p.accounts.length}` },
    { label: "RAM Roblox", value: formatNumber(ram), unit: "MB" },
    { label: "CPU", value: `${Math.min(95, running * 6 + 3)}`, unit: "%" },
    { label: "Lama AFK", value: formatDuration(p.uptime), unit: "" },
    { label: "Terputus", value: `${drops}`, unit: "×", warn: drops > 0 },
  ];

  return (
    <div className="space-y-4">
      <Panel>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-3 py-2.5">
          <span className="text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">Luncurkan</span>
          <select value={p.game.id} onChange={(e) => p.setGameId(Number(e.target.value))} className={cn(inputCls, "w-56")}>
            {games.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
          </select>
          <span className="font-mono text-[11px] text-zinc-400">
            place {p.game.placeId} · {formatNumber(p.game.playing)} bermain · maks {p.game.maxPlayers}
          </span>
          <div className="ml-auto flex items-center gap-2">
            <label className="flex items-center gap-1.5 text-[12px] text-zinc-500">
              jeda
              <input type="number" min={1} value={p.delay} onChange={(e) => p.setDelay(Math.max(1, Number(e.target.value)))} className={cn(inputCls, "w-12 text-center font-mono")} />
              dtk
            </label>
            <Button onClick={p.stopAll} disabled={running === 0}>
              <Square size={11} /> Stop semua
            </Button>
            <Button variant="primary" onClick={p.launchSelected} disabled={p.selected.length === 0}>
              <Play size={11} fill="currentColor" /> Mulai {p.selected.length} akun
            </Button>
          </div>
        </div>
      </Panel>

      <div className="grid grid-cols-5 divide-x divide-zinc-200 rounded-[6px] border border-zinc-200">
        {metrics.map((m) => (
          <div key={m.label} className="px-4 py-3">
            <p className="text-[11px] text-zinc-500">{m.label}</p>
            <p className={cn("mt-1 font-mono text-[22px] leading-none tracking-tight", m.warn ? "text-brand" : "text-zinc-900")}>
              {m.value}
              <span className="ml-1 text-[12px] text-zinc-400">{m.unit}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_320px]">
        <Panel title={`Sesi · ${p.accounts.length} akun`} action={<span className="text-[11px] text-zinc-400">{p.selected.length} dipilih</span>}>
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-200 text-left text-[11px] text-zinc-500">
                <th className="w-8 py-2 pl-3">
                  <input type="checkbox" checked={allSelected} onChange={() => p.selectAll(!allSelected)} className="accent-brand" />
                </th>
                <th className="py-2 font-medium">Akun</th>
                <th className="py-2 font-medium">User ID</th>
                <th className="py-2 font-medium">Status</th>
                <th className="py-2 text-right font-medium">RAM</th>
                <th className="py-2 text-right font-medium">Durasi</th>
                <th className="w-24 py-2 pr-3" />
              </tr>
            </thead>
            <tbody>
              {p.accounts.map((a) => {
                const active = a.status !== "idle";
                return (
                  <tr key={a.id} className={cn("group h-10 border-b border-zinc-100 last:border-0 hover:bg-zinc-50", p.selected.includes(a.id) && "bg-brand-soft/40")}>
                    <td className="pl-3">
                      <input type="checkbox" checked={p.selected.includes(a.id)} onChange={() => p.toggleSelect(a.id)} className="accent-brand" />
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <Initials name={a.display} />
                        <span className="font-medium text-zinc-900">{a.display}</span>
                        <span className="text-zinc-400">@{a.username}</span>
                      </div>
                    </td>
                    <td className="font-mono text-[11px] text-zinc-500">{a.userId}</td>
                    <td><StatusText status={a.status} /></td>
                    <td className="text-right font-mono text-[12px] text-zinc-700">{a.ramMb ? `${a.ramMb} MB` : "—"}</td>
                    <td className="text-right font-mono text-[12px] text-zinc-700">
                      {a.since && a.status === "ingame" ? formatDuration(Math.max(0, Math.floor((p.now - a.since) / 1000))) : "—"}
                    </td>
                    <td className="pr-3">
                      <div className="flex justify-end gap-1">
                        <button onClick={() => p.launch(a.id)} title="Rejoin" className="rounded-[4px] p-1 text-zinc-400 opacity-0 group-hover:opacity-100 hover:bg-zinc-200 hover:text-zinc-900">
                          <RotateCw size={13} />
                        </button>
                        {active ? (
                          <Button variant="danger" className="h-6 w-14" onClick={() => p.stop(a.id)}>Stop</Button>
                        ) : (
                          <Button className="h-6 w-14" onClick={() => p.launch(a.id)}>Main</Button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Panel>

        <Panel title="Log" action={<span className="font-mono text-[10px] text-zinc-400">{p.logs.length} baris</span>} className="flex flex-col">
          <div className="h-[380px] overflow-y-auto bg-zinc-50/50 p-3 font-mono text-[11px] leading-5">
            {p.logs.length === 0 && <p className="text-zinc-400">$ menunggu sesi…</p>}
            {p.logs.map((l) => (
              <p key={l.id} className="flex gap-2">
                <span className="shrink-0 text-zinc-400">{l.time}</span>
                <span className={l.tone === "warn" ? "text-brand" : l.tone === "ok" ? "text-zinc-900" : "text-zinc-500"}>{l.text}</span>
              </p>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
