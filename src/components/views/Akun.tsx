import { Search, Trash2, UserPlus } from "lucide-react";
import { useState } from "react";
import type { Account } from "@/lib/data";
import { formatNumber } from "@/lib/data";
import { Avatar, Button, Card, PageHeader, StatusBadge } from "../ui";

type Props = { accounts: Account[]; onAdd: () => void; onDelete: (id: number) => void };

export function Akun({ accounts, onAdd, onDelete }: Props) {
  const [q, setQ] = useState("");
  const list = accounts.filter((a) => `${a.display} ${a.username}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <PageHeader
        title="Akun Roblox"
        desc="Simpan semua akun di satu tempat. Data login dienkripsi dan hanya tersimpan di PC kamu."
        action={
          <Button onClick={onAdd}>
            <UserPlus size={16} /> Tambah Akun
          </Button>
        }
      />
      <Card>
        <div className="border-b border-slate-100 p-4">
          <div className="relative max-w-xs">
            <Search size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-slate-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari akun…"
              className="w-full rounded-xl border border-slate-200 py-2 pr-3 pl-9 text-sm outline-none focus:border-emerald-300 focus:ring-4 focus:ring-emerald-100"
            />
          </div>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs tracking-wide text-slate-400 uppercase">
              <th className="px-5 py-3 font-medium">Akun</th>
              <th className="px-5 py-3 font-medium">Robux</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">RAM</th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {list.map((a) => (
              <tr key={a.id} className="hover:bg-slate-50/60">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <Avatar account={a} size="sm" />
                    <div>
                      <p className="font-medium text-slate-900">{a.display}</p>
                      <p className="text-xs text-slate-500">@{a.username}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3 text-slate-600">R$ {formatNumber(a.robux)}</td>
                <td className="px-5 py-3"><StatusBadge status={a.status} /></td>
                <td className="px-5 py-3 text-slate-600">{a.ramMb ? `${a.ramMb} MB` : "-"}</td>
                <td className="px-5 py-3 text-right">
                  <Button variant="ghost" className="px-2.5" aria-label="Hapus" onClick={() => onDelete(a.id)}>
                    <Trash2 size={16} />
                  </Button>
                </td>
              </tr>
            ))}
            {list.length === 0 && (
              <tr><td colSpan={5} className="px-5 py-10 text-center text-slate-400">Akun tidak ditemukan.</td></tr>
            )}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
