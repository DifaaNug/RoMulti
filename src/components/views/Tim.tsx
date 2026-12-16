import { Play, Plus, Trash2 } from "lucide-react";
import type { Account, Team } from "@/lib/data";
import { games } from "@/lib/data";
import { Button, Initials, PageHeader, Panel } from "../ui";

type Props = { teams: Team[]; accounts: Account[]; selected: number[]; onCreate: () => void; onDelete: (id: number) => void; onOpen: (t: Team) => void };

export function Tim({ teams, accounts, selected, onCreate, onDelete, onOpen }: Props) {
  return (
    <div>
      <PageHeader
        title="Tim"
        desc="Simpan kombinasi akun + game, buka semuanya sekali klik."
        action={
          <Button onClick={onCreate} disabled={selected.length === 0} title="Pilih akun di halaman Sesi dulu">
            <Plus size={13} /> Simpan {selected.length} akun terpilih
          </Button>
        }
      />
      <Panel title={`${teams.length} tim`}>
        <ul>
          {teams.map((t) => {
            const game = games.find((g) => g.id === t.gameId)!;
            const members = accounts.filter((a) => t.accountIds.includes(a.id));
            return (
              <li key={t.id} className="group flex h-12 items-center gap-4 border-b border-zinc-100 px-3 last:border-0 hover:bg-zinc-50">
                <div className="w-48">
                  <p className="font-medium text-zinc-900">{t.name}</p>
                  <p className="font-mono text-[10px] text-zinc-400">{members.length} akun</p>
                </div>
                <span className="w-48 truncate text-zinc-600">{game.name}</span>
                <div className="flex flex-1 -space-x-1">
                  {members.map((m) => <Initials key={m.id} name={m.display} className="ring-2 ring-white" />)}
                </div>
                <button onClick={() => onDelete(t.id)} title="Hapus" className="rounded-[4px] p-1 text-zinc-400 opacity-0 group-hover:opacity-100 hover:bg-brand-soft hover:text-brand">
                  <Trash2 size={13} />
                </button>
                <Button variant="primary" onClick={() => onOpen(t)}>
                  <Play size={11} fill="currentColor" /> Buka
                </Button>
              </li>
            );
          })}
          {teams.length === 0 && <li className="py-10 text-center text-zinc-400">Belum ada tim.</li>}
        </ul>
      </Panel>
    </div>
  );
}
