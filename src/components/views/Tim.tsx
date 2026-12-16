import { Play, Plus, Trash2 } from "lucide-react";
import type { Account, Team } from "@/lib/data";
import { games } from "@/lib/data";
import { Avatar, Button, Card, PageHeader, cn } from "../ui";

type Props = {
  teams: Team[];
  accounts: Account[];
  selected: number[];
  onCreate: () => void;
  onDelete: (id: number) => void;
  onOpen: (t: Team) => void;
};

export function Tim({ teams, accounts, selected, onCreate, onDelete, onOpen }: Props) {
  return (
    <div>
      <PageHeader
        title="Tim Akun"
        desc="Kelompokkan akun + game tujuan, lalu buka semuanya dengan satu klik."
        action={
          <Button onClick={onCreate} disabled={selected.length === 0} title="Centang akun di Beranda dulu">
            <Plus size={16} /> Buat dari {selected.length} akun terpilih
          </Button>
        }
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {teams.map((t) => {
          const game = games.find((g) => g.id === t.gameId)!;
          const members = accounts.filter((a) => t.accountIds.includes(a.id));
          return (
            <Card key={t.id} className="overflow-hidden">
              <div className={cn("h-20 bg-gradient-to-br", game.gradient)} />
              <div className="p-5">
                <div className="-mt-12 mb-3 flex -space-x-2">
                  {members.map((m) => <Avatar key={m.id} account={m} />)}
                </div>
                <p className="font-semibold text-slate-900">{t.name}</p>
                <p className="text-sm text-slate-500">{game.name} · {members.length} akun</p>
                <div className="mt-4 flex gap-2">
                  <Button className="flex-1" onClick={() => onOpen(t)}>
                    <Play size={14} /> Buka Tim
                  </Button>
                  <Button variant="ghost" className="px-2.5" aria-label="Hapus tim" onClick={() => onDelete(t.id)}>
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
        {teams.length === 0 && (
          <Card className="col-span-full py-16 text-center text-sm text-slate-400">Belum ada tim.</Card>
        )}
      </div>
    </div>
  );
}
