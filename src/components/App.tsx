"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Account, LogItem, Team, View } from "@/lib/data";
import { games, initialAccounts, initialTeams } from "@/lib/data";
import { defaultSettings, type Settings } from "@/lib/settings";
import { AddAccountModal } from "./AddAccountModal";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { Akun } from "./views/Akun";
import { Beranda } from "./views/Beranda";
import { JagaAfk } from "./views/JagaAfk";
import { LiveWall } from "./views/LiveWall";
import { Pengaturan } from "./views/Pengaturan";
import { Tim } from "./views/Tim";

const colors = ["bg-emerald-500", "bg-sky-500", "bg-violet-500", "bg-amber-500", "bg-rose-500", "bg-teal-500"];
const fmtUptime = (s: number) => [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) => String(n).padStart(2, "0")).join(":");

export function App() {
  const [view, setView] = useState<View>("beranda");
  const [accounts, setAccounts] = useState<Account[]>(initialAccounts);
  const [teams, setTeams] = useState<Team[]>(initialTeams);
  const [gameId, setGameId] = useState(1);
  const [selected, setSelected] = useState<number[]>([1, 2]);
  const [delay, setDelay] = useState(4);
  const [logs, setLogs] = useState<LogItem[]>([]);
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [showAdd, setShowAdd] = useState(false);
  const [uptime, setUptime] = useState(0);

  const settingsRef = useRef(settings);
  const accountsRef = useRef(accounts);
  const logId = useRef(0);
  useEffect(() => {
    settingsRef.current = settings;
    accountsRef.current = accounts;
  });

  const game = games.find((g) => g.id === gameId)!;
  const running = accounts.filter((a) => a.status === "ingame").length;
  const ramTotal = accounts.reduce((s, a) => s + a.ramMb, 0);

  const set = useCallback(<K extends keyof Settings>(k: K, v: Settings[K]) => setSettings((s) => ({ ...s, [k]: v })), []);
  const patch = (id: number, p: Partial<Account>) => setAccounts((list) => list.map((a) => (a.id === id ? { ...a, ...p } : a)));

  const log = useCallback((text: string, tone: LogItem["tone"] = "info") => {
    const time = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    setLogs((l) => [{ id: ++logId.current, time, text, tone }, ...l].slice(0, 30));
  }, []);

  const launch = useCallback(
    (id: number) => {
      const name = accountsRef.current.find((a) => a.id === id)?.username;
      setAccounts((list) => list.map((a) => (a.id === id ? { ...a, status: "launching", ramMb: 120 } : a)));
      log(`@${name} membuka Roblox…`);
      setTimeout(() => {
        setAccounts((list) =>
          list.map((a) => (a.id === id && a.status === "launching" ? { ...a, status: "ingame", ramMb: 230 + Math.round(Math.random() * 60) } : a)),
        );
        log(`@${name} masuk ke game`, "ok");
      }, 1800);
    },
    [log],
  );

  const stop = (id: number) => {
    patch(id, { status: "idle", ramMb: 0 });
    log(`@${accounts.find((a) => a.id === id)?.username} dihentikan`);
  };

  const launchMany = (ids: number[]) => ids.forEach((id, i) => setTimeout(() => launch(id), i * delay * 1000));

  useEffect(() => {
    const t = setInterval(() => {
      setAccounts((list) =>
        list.map((a) => {
          if (a.status !== "ingame") return a;
          if (Math.random() < 0.02) {
            log(`@${a.username} terputus dari server`, "warn");
            if (settingsRef.current.autoRejoin) setTimeout(() => launch(a.id), 3000);
            return { ...a, status: "disconnected" };
          }
          return { ...a, ramMb: Math.max(200, a.ramMb + Math.round(Math.random() * 20 - 9)) };
        }),
      );
    }, 3000);
    return () => clearInterval(t);
  }, [launch, log]);

  useEffect(() => {
    if (running === 0) return;
    const t = setInterval(() => setUptime((u) => u + 1), 1000);
    return () => clearInterval(t);
  }, [running]);

  const views: Record<View, React.ReactNode> = {
    beranda: (
      <Beranda
        accounts={accounts}
        game={game}
        setGameId={setGameId}
        selected={selected}
        toggleSelect={(id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))}
        selectAll={(on) => setSelected(on ? accounts.map((a) => a.id) : [])}
        launch={launch}
        stop={stop}
        launchSelected={() => launchMany(selected)}
        delay={delay}
        setDelay={setDelay}
        logs={logs}
        uptime={fmtUptime(uptime)}
      />
    ),
    live: <LiveWall accounts={accounts} game={game} launch={launch} stop={stop} goHome={() => setView("beranda")} />,
    akun: (
      <Akun
        accounts={accounts}
        onAdd={() => setShowAdd(true)}
        onDelete={(id) => {
          setAccounts((l) => l.filter((a) => a.id !== id));
          setSelected((s) => s.filter((x) => x !== id));
        }}
      />
    ),
    tim: (
      <Tim
        teams={teams}
        accounts={accounts}
        selected={selected}
        onCreate={() => setTeams((t) => [...t, { id: (t.at(-1)?.id ?? 0) + 1, name: `Tim ${t.length + 1}`, gameId, accountIds: selected }])}
        onDelete={(id) => setTeams((t) => t.filter((x) => x.id !== id))}
        onOpen={(team) => {
          setGameId(team.gameId);
          launchMany(team.accountIds);
          setView("live");
        }}
      />
    ),
    afk: <JagaAfk s={settings} set={set} />,
    pengaturan: <Pengaturan s={settings} set={set} />,
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-800">
      <Sidebar
        view={view}
        setView={setView}
        running={running}
        total={accounts.length}
        ramMb={ramTotal}
        onTrimRam={() => {
          setAccounts((l) => l.map((a) => (a.ramMb ? { ...a, ramMb: Math.round(a.ramMb * 0.8) } : a)));
          log("RAM dibersihkan", "ok");
        }}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          antiAfk={settings.antiAfk}
          autoClick={settings.autoClick}
          sleepMode={settings.sleepMode}
          setAntiAfk={(v) => set("antiAfk", v)}
          setAutoClick={(v) => set("autoClick", v)}
          setSleepMode={(v) => set("sleepMode", v)}
          onAddAccount={() => setShowAdd(true)}
        />
        <main className="flex-1 overflow-y-auto px-8 py-8">{views[view]}</main>
      </div>
      {showAdd && (
        <AddAccountModal
          onClose={() => setShowAdd(false)}
          onAdd={(display, username) => {
            setAccounts((l) => [
              ...l,
              { id: (l.at(-1)?.id ?? 0) + 1, display, username, robux: 0, status: "idle", ramMb: 0, color: colors[l.length % colors.length] },
            ]);
            setShowAdd(false);
            log(`Akun @${username} ditambahkan`, "ok");
          }}
        />
      )}
    </div>
  );
}
