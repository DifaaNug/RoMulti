import { X } from "lucide-react";
import { useState } from "react";
import { Button, Kbd, cn, inputCls } from "./ui";

export function AddAccountModal({ onClose, onAdd }: { onClose: () => void; onAdd: (display: string, username: string) => void }) {
  const [username, setUsername] = useState("");
  const [display, setDisplay] = useState("");
  const submit = () => username.trim() && onAdd(display.trim() || username.trim(), username.trim());
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-zinc-900/10 pt-[15vh]" onClick={onClose}>
      <div className="w-full max-w-sm rounded-[8px] border border-zinc-300 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.08)]" onClick={(e) => e.stopPropagation()}>
        <div className="flex h-10 items-center justify-between border-b border-zinc-200 px-4">
          <h2 className="font-semibold text-zinc-900">Tambah akun</h2>
          <button onClick={onClose} className="text-zinc-400 hover:text-zinc-900" aria-label="Tutup"><X size={15} /></button>
        </div>
        <div className="space-y-3 p-4">
          <Button className="h-8 w-full">Login lewat jendela Roblox</Button>
          <p className="text-center text-[11px] text-zinc-400">atau isi manual</p>
          {[
            { label: "Username", value: username, set: setUsername, ph: "difa_alt04" },
            { label: "Nama tampilan", value: display, set: setDisplay, ph: "Alt Farm 4" },
          ].map((f) => (
            <label key={f.label} className="block">
              <span className="mb-1 block text-[12px] text-zinc-600">{f.label}</span>
              <input value={f.value} onChange={(e) => f.set(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submit()} placeholder={f.ph} className={cn(inputCls, "h-8 w-full")} />
            </label>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-zinc-200 px-4 py-2.5">
          <span className="text-[11px] text-zinc-400"><Kbd>Esc</Kbd> tutup</span>
          <Button variant="primary" disabled={!username.trim()} onClick={submit}>Simpan <Kbd>↵</Kbd></Button>
        </div>
      </div>
    </div>
  );
}
