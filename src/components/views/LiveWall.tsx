import { LayoutGrid, Maximize2, Play, RotateCw, Square } from "lucide-react";
import { useState } from "react";
import type { Account, Game } from "@/lib/data";
import { Avatar, Button, Card, PageHeader, StatusBadge, cn } from "../ui";

const layouts = [
  { label: "2 × 2", cols: "md:grid-cols-2" },
  { label: "3 × 3", cols: "md:grid-cols-3" },
  { label: "4 × 4", cols: "md:grid-cols-4" },
];

type Props = { accounts: Account[]; game: Game; launch: (id: number) => void; stop: (id: number) => void; goHome: () => void };

export function LiveWall({ accounts, game, launch, stop, goHome }: Props) {
  const [layout, setLayout] = useState(1);
  const live = accounts.filter((a) => a.status !== "idle");

  return (
    <div>
      <PageHeader
        title="Layar Live"
        desc="Pantau semua akun sekaligus. Klik layar untuk mengontrol akun tersebut."
        action={
          <div className="flex rounded-xl border border-slate-200 bg-white p-1">
            {layouts.map((l, i) => (
              <button
                key={l.label}
                onClick={() => setLayout(i)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-medium transition",
                  layout === i ? "bg-emerald-500 text-white" : "text-slate-500 hover:bg-slate-50",
                )}
              >
                {l.label}
              </button>
            ))}
          </div>
        }
      />

      {live.length === 0 ? (
        <Card className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-500">
            <LayoutGrid size={26} />
          </div>
          <p className="font-semibold text-slate-900">Belum ada akun yang berjalan</p>
          <p className="mt-1 mb-5 text-sm text-slate-500">Mulai akun dari Beranda, layarnya akan muncul di sini.</p>
          <Button onClick={goHome}>
            <Play size={16} /> Ke Beranda
          </Button>
        </Card>
      ) : (
        <div className={cn("grid grid-cols-1 gap-4", layouts[layout].cols)}>
          {live.map((a) => (
            <Card key={a.id} className="group overflow-hidden">
              <div className="flex items-center gap-2 border-b border-slate-100 px-3 py-2">
                <Avatar account={a} size="sm" />
                <span className="flex-1 truncate text-sm font-medium text-slate-800">@{a.username}</span>
                <span className="text-xs text-slate-400">{a.ramMb} MB</span>
              </div>
              <div className={cn("relative aspect-video bg-gradient-to-br", game.gradient)}>
                <div className="absolute inset-0 flex items-center justify-center bg-white/10">
                  {a.status === "ingame" ? (
                    <span className="rounded-full bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                      {game.name}
                    </span>
                  ) : (
                    <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-slate-700">
                      {a.status === "launching" ? "Membuka Roblox…" : "Koneksi terputus, menyambung ulang…"}
                    </span>
                  )}
                </div>
                <div className="absolute top-2 left-2">
                  <StatusBadge status={a.status} />
                </div>
                <div className="absolute right-2 bottom-2 flex gap-1 opacity-0 transition group-hover:opacity-100">
                  {[
                    { icon: Maximize2, label: "Fokus", fn: () => {} },
                    { icon: RotateCw, label: "Rejoin", fn: () => launch(a.id) },
                    { icon: Square, label: "Stop", fn: () => stop(a.id) },
                  ].map(({ icon: Icon, label, fn }) => (
                    <button
                      key={label}
                      onClick={fn}
                      aria-label={label}
                      className="rounded-lg bg-white/90 p-2 text-slate-700 shadow-sm hover:bg-white"
                    >
                      <Icon size={14} />
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
