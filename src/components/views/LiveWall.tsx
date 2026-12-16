import { Maximize2, RotateCw, Square } from "lucide-react";
import { useState } from "react";
import type { Account, Game } from "@/lib/data";
import { statusLabel } from "@/lib/data";
import { Button, PageHeader, StatusText, cn } from "../ui";

const layouts = [
  { label: "2", cols: "grid-cols-2" },
  { label: "3", cols: "grid-cols-3" },
  { label: "4", cols: "grid-cols-4" },
];

type Props = { accounts: Account[]; game: Game; launch: (id: number) => void; stop: (id: number) => void; goHome: () => void };

export function LiveWall({ accounts, game, launch, stop, goHome }: Props) {
  const [layout, setLayout] = useState(1);
  const live = accounts.filter((a) => a.status !== "idle");

  return (
    <div>
      <PageHeader
        title="Layar Live"
        desc={`${live.length} jendela aktif · klik layar untuk mengambil kontrol`}
        action={
          <div className="flex items-center gap-2 text-[12px] text-zinc-500">
            kolom
            <div className="flex overflow-hidden rounded-[5px] border border-zinc-300">
              {layouts.map((l, i) => (
                <button
                  key={l.label}
                  onClick={() => setLayout(i)}
                  className={cn("h-7 w-8 border-r border-zinc-300 font-mono text-[12px] last:border-0", layout === i ? "bg-zinc-900 text-white" : "bg-white text-zinc-600 hover:bg-zinc-50")}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        }
      />

      {live.length === 0 ? (
        <div className="stripes flex flex-col items-center justify-center rounded-[6px] border border-dashed border-zinc-300 py-24 text-center">
          <p className="font-medium text-zinc-900">Tidak ada jendela aktif</p>
          <p className="mt-1 mb-4 text-zinc-500">Jalankan akun dari halaman Sesi.</p>
          <Button onClick={goHome}>Ke Sesi</Button>
        </div>
      ) : (
        <div className={cn("grid gap-3", layouts[layout].cols)}>
          {live.map((a, i) => (
            <div key={a.id} className="group overflow-hidden rounded-[6px] border border-zinc-200 bg-white hover:border-zinc-400">
              <div className="flex h-7 items-center gap-2 border-b border-zinc-200 px-2">
                <span className="font-mono text-[10px] text-zinc-400">#{i + 1}</span>
                <span className="truncate text-[12px] font-medium text-zinc-800">@{a.username}</span>
                <span className="ml-auto font-mono text-[10px] text-zinc-400">{a.ramMb} MB</span>
              </div>
              <div className="stripes relative aspect-video">
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
                  <span className="font-mono text-[11px] text-zinc-500">{a.status === "ingame" ? game.name : `${statusLabel[a.status]}…`}</span>
                  {a.status === "ingame" && <span className="font-mono text-[10px] text-zinc-400">1280×720 · 15 fps</span>}
                </div>
                <div className="absolute bottom-1.5 left-2"><StatusText status={a.status} /></div>
                <div className="absolute top-1.5 right-1.5 flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                  {[
                    { icon: Maximize2, label: "Fokus", fn: () => {} },
                    { icon: RotateCw, label: "Rejoin", fn: () => launch(a.id) },
                    { icon: Square, label: "Stop", fn: () => stop(a.id) },
                  ].map(({ icon: Icon, label, fn }) => (
                    <button key={label} onClick={fn} title={label} className="rounded-[4px] border border-zinc-200 bg-white p-1 text-zinc-600 hover:text-zinc-900">
                      <Icon size={12} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
