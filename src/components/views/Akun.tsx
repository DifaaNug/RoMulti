import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import type { Account } from "@/lib/data";
import { formatNumber } from "@/lib/data";
import { Button, Initials, PageHeader, Panel, StatusText, cn, inputCls } from "../ui";

type Props = { accounts: Account[]; onAdd: () => void; onDelete: (id: number) => void };

export function Akun({ accounts, onAdd, onDelete }: Props) {
  const [q, setQ] = useState("");
  const list = accounts.filter((a) => `${a.display} ${a.username} ${a.userId}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <PageHeader
        title="Akun"
        desc="Login tersimpan terenkripsi di PC ini. Tidak pernah dikirim ke server mana pun."
        action={<Button variant="primary" onClick={onAdd}><Plus size={13} /> Tambah akun</Button>}
      />
      <Panel
        title={`${list.length} akun`}
        action={<input value={q} onChange={(e) => setQ(e.target.value)} placeholder="filter…" className={cn(inputCls, "h-6 w-48")} />}
      >
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-200 text-left text-[11px] text-zinc-500">
              <th className="py-2 pl-3 font-medium">Akun</th>
              <th className="py-2 font-medium">User ID</th>
              <th className="py-2 font-medium">Login</th>
              <th className="py-2 font-medium">Status</th>
              <th className="py-2 text-right font-medium">Robux</th>
              <th className="w-12 py-2 pr-3" />
            </tr>
          </thead>
          <tbody>
            {list.map((a) => (
              <tr key={a.id} className="group h-10 border-b border-zinc-100 last:border-0 hover:bg-zinc-50">
                <td className="pl-3">
                  <div className="flex items-center gap-2">
                    <Initials name={a.display} />
                    <span className="font-medium text-zinc-900">{a.display}</span>
                    <span className="text-zinc-400">@{a.username}</span>
                  </div>
                </td>
                <td className="font-mono text-[11px] text-zinc-500">{a.userId}</td>
                <td className="font-mono text-[11px] text-emerald-600">valid</td>
                <td><StatusText status={a.status} /></td>
                <td className="text-right font-mono text-[12px] text-zinc-700">R$ {formatNumber(a.robux)}</td>
                <td className="pr-3 text-right">
                  <button onClick={() => onDelete(a.id)} title="Hapus" className="rounded-[4px] p-1 text-zinc-400 opacity-0 group-hover:opacity-100 hover:bg-brand-soft hover:text-brand">
                    <Trash2 size={13} />
                  </button>
                </td>
              </tr>
            ))}
            {list.length === 0 && (
              <tr><td colSpan={6} className="py-10 text-center text-zinc-400">Tidak ada akun yang cocok.</td></tr>
            )}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}
