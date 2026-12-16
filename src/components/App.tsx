"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Account, LogItem, Team, View } from "@/lib/data";
import { games, initialAccounts, initialTeams } from "@/lib/data";
import { defaultSettings, type Settings } from "@/lib/settings";
import { AddAccountModal } from "./AddAccountModal";
import { Sidebar, menu } from "./Sidebar";
import { StatusBar } from "./StatusBar";
import { Topbar } from "./Topbar";
import { Akun } from "./views/Akun";
import { Beranda } from "./views/Beranda";
import { JagaAfk } from "./views/JagaAfk";
import { LiveWall } from "./views/LiveWall";
import { Pengaturan } from "./views/Pengaturan";
import { Tim } from "./views/Tim";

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
  const [now, setNow] = useState(0);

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

  const log = useCallback((text: string, tone: LogItem["tone"] = "info") => {
    const time = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    setLogs((l) => [{ id: ++logId.current, time, text, tone }, ...l].slice(0, 60));
  }, []);

  const launch = useCallback(
    (id: number) => {
      const name = accountsRef.current.find((a) => a.id === id)?.username;
      setAccounts((list) => list.map((a) => (a.id === id ? { ...a, status: "launching", ramMb: 120, since: undefined } : a)));
      log(`@${name} membuka client`);
      setTimeout(() => {
        const since = Date.now();
        setAccounts((list) =>
          list.map((a) => (a.id === id && a.status === "launching" ? { ...a, status: "ingame", since, ramMb: 230 + Math.round(Math.random() * 60) } : a)),
        );
        log(`@${name} masuk ${games.find((g) => g.id === gameId)?.name}`, "ok");
      }, 1800);
    },
    [log, gameId],
  );

  const stop = (id: number) => {
    setAccounts((list) => list.map((a) => (a.id === id ? { ...a, status: "idle", ramMb: 0, since: undefined } : a)));
    log(`@${accounts.find((a) => a.id === id)?.username} dihentikan`);
  };

  const stopAll = () => {
    setAccounts((list) => list.map((a) => ({ ...a, status: "idle", ramMb: 0, since: undefined })));
    log("semua sesi dihentikan");
  };

  const launchMany = (ids: number[]) => ids.forEach((id, i) => setTimeout(() => launch(id), i * delay * 1000));

  useEffect(() => {
    const t = setInterval(() => {
      setAccounts((list) =>
        list.map((a) => {
          if (a.status !== "ingame") return a;
          if (Math.random() < 0.015) {
            log(`@${a.username} terputus (error 277)`, "warn");
            if (settingsRef.current.autoRejoin) setTimeout(() => launch(a.id), 3000);
            return { ...a, status: "disconnected", since: undefined };
          }
          return { ...a, ramMb: Math.max(200, a.ramMb + Math.round(Math.random() * 20 - 9)) };
        }),
      );
    }, 3000);
    return () => clearInterval(t);
  }, [launch, log]);

  useEffect(() => {
    const t = setInterval(() => {
      setNow(Date.now());
      if (accountsRef.current.some((a) => a.status === "ingame")) setUptime((u) => u + 1);
    }, 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setShowAdd(false);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        return document.getElementById("global-search")?.focus();
      }
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || e.ctrlKey || e.altKey || e.metaKey) return;
      const item = menu[Number(e.key) - 1];
      if (item) setView(item.id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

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
        stopAll={stopAll}
        launchSelected={() => launchMany(selected)}
        delay={delay}
        setDelay={setDelay}
        logs={logs}
        uptime={uptime}
        now={now}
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
    <div className="flex h-screen flex-col bg-white text-zinc-800">
      <div className="flex min-h-0 flex-1">
        <Sidebar
          view={view}
          setView={setView}
          running={running}
          total={accounts.length}
          ramMb={ramTotal}
          onTrimRam={() => {
            setAccounts((l) => l.map((a) => (a.ramMb ? { ...a, ramMb: Math.round(a.ramMb * 0.8) } : a)));
            log("working set dikosongkan, RAM -20%", "ok");
          }}
        />
        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar
            view={view}
            onAddAccount={() => setShowAdd(true)}
            flags={[
              { label: "Anti-AFK", on: settings.antiAfk, set: (v) => set("antiAfk", v) },
              { label: "Auto rejoin", on: settings.autoRejoin, set: (v) => set("autoRejoin", v) },
              { label: "Mode tidur", on: settings.sleepMode, set: (v) => set("sleepMode", v) },
            ]}
          />
          <main className="flex-1 overflow-y-auto px-6 py-5">{views[view]}</main>
        </div>
      </div>
      <StatusBar
        live={running > 0}
        items={[
          `${running}/${accounts.length} sesi`,
          `RAM ${ramTotal} MB`,
          settings.antiAfk ? `anti-afk ${settings.afkMethod} /${settings.afkInterval}m` : "anti-afk mati",
          `fps ${settings.fpsCap}`,
          settings.multiRoblox ? "multi-roblox aktif" : "multi-roblox mati",
        ]}
      />
      {showAdd && (
        <AddAccountModal
          onClose={() => setShowAdd(false)}
          onAdd={(display, username) => {
            setAccounts((l) => [
              ...l,
              { id: (l.at(-1)?.id ?? 0) + 1, display, username, userId: "—", robux: 0, status: "idle", ramMb: 0 },
            ]);
            setShowAdd(false);
            log(`akun @${username} ditambahkan`, "ok");
          }}
        />
      )}
    </div>
  );
}
