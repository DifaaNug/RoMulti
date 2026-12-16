import { Plus, Search } from "lucide-react";
import type { View } from "@/lib/data";
import { Button, Kbd, Toggle } from "./ui";
import { menu } from "./Sidebar";

type Flag = { label: string; on: boolean; set: (v: boolean) => void };

export function Topbar({ view, flags, onAddAccount }: { view: View; flags: Flag[]; onAddAccount: () => void }) {
  return (
    <header className="flex h-11 shrink-0 items-center gap-4 border-b border-zinc-200 px-5">
      <div className="flex shrink-0 items-center gap-1.5 text-[12px]">
        <span className="text-zinc-400">romulti</span>
        <span className="text-zinc-300">/</span>
        <span className="font-medium text-zinc-900">{menu.find((m) => m.id === view)?.label}</span>
      </div>
      <label className="ml-2 flex h-7 min-w-0 max-w-72 flex-1 items-center gap-2 rounded-[5px] border border-zinc-200 bg-zinc-50 px-2 text-zinc-400 focus-within:border-zinc-900 focus-within:bg-white">
        <Search size={13} />
        <input id="global-search" placeholder="Tempel link game / cari akun" className="flex-1 bg-transparent text-[12px] text-zinc-900 outline-none placeholder:text-zinc-400" />
        <span className="hidden lg:inline"><Kbd>Ctrl K</Kbd></span>
      </label>
      <div className="ml-auto flex items-center divide-x divide-zinc-200">
        {flags.map((f) => (
          <label key={f.label} className="flex cursor-pointer items-center gap-2 px-3 text-[12px] whitespace-nowrap text-zinc-600">
            {f.label}
            <Toggle checked={f.on} onChange={f.set} />
          </label>
        ))}
      </div>
      <Button variant="primary" onClick={onAddAccount}>
        <Plus size={13} /> Akun
      </Button>
    </header>
  );
}
