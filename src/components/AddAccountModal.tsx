import { Globe, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui";

export function AddAccountModal({ onClose, onAdd }: { onClose: () => void; onAdd: (display: string, username: string) => void }) {
  const [username, setUsername] = useState("");
  const [display, setDisplay] = useState("");
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/20 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Tambah akun Roblox</h2>
          <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100" aria-label="Tutup">
            <X size={18} />
          </button>
        </div>
        <Button variant="secondary" className="w-full py-3">
          <Globe size={16} /> Login lewat jendela Roblox (disarankan)
        </Button>
        <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
          <span className="h-px flex-1 bg-slate-200" /> atau isi manual <span className="h-px flex-1 bg-slate-200" />
        </div>
        <div className="space-y-3">
          {[
            { label: "Username", value: username, set: setUsername, ph: "contoh: difa_alt04" },
            { label: "Nama tampilan", value: display, set: setDisplay, ph: "contoh: Alt Farm 4" },
          ].map((f) => (
            <label key={f.label} className="block">
              <span className="mb-1 block text-sm font-medium text-slate-700">{f.label}</span>
              <input
                value={f.value}
                onChange={(e) => f.set(e.target.value)}
                placeholder={f.ph}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-300 focus:ring-4 focus:ring-emerald-100"
              />
            </label>
          ))}
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>Batal</Button>
          <Button disabled={!username.trim()} onClick={() => onAdd(display.trim() || username.trim(), username.trim())}>Simpan</Button>
        </div>
      </div>
    </div>
  );
}
