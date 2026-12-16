import type { Settings } from "@/lib/settings";
import { Card, PageHeader } from "../ui";
import { SettingRow } from "./SettingRow";

type Props = { s: Settings; set: <K extends keyof Settings>(k: K, v: Settings[K]) => void };

export function Pengaturan({ s, set }: Props) {
  return (
    <div className="max-w-3xl">
      <PageHeader title="Pengaturan" desc="Preferensi aplikasi RoMulti." />
      <Card className="divide-y divide-slate-100 px-5">
        <SettingRow title="Multi Roblox" desc="Izinkan beberapa client Roblox terbuka bersamaan. Tutup Roblox dulu sebelum mengubah." checked={s.multiRoblox} onChange={(v) => set("multiRoblox", v)} />
        <SettingRow title="Jalan saat Windows menyala" desc="Buka RoMulti otomatis setelah PC hidup." checked={s.startWithWindows} onChange={(v) => set("startWithWindows", v)} />
        <SettingRow title="Kecilkan ke tray" desc="Saat ditutup, RoMulti tetap jalan di pojok taskbar." checked={s.minimizeToTray} onChange={(v) => set("minimizeToTray", v)} />
        <SettingRow title="Bahasa" desc="Bahasa tampilan aplikasi.">
          <select
            value={s.language}
            onChange={(e) => set("language", e.target.value as Settings["language"])}
            className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-700 outline-none focus:border-emerald-300"
          >
            <option value="id">Indonesia</option>
            <option value="en">English</option>
          </select>
        </SettingRow>
      </Card>
      <p className="mt-4 text-xs text-slate-400">
        RoMulti tidak berafiliasi dengan Roblox Corporation. Gunakan hanya dengan akun milik sendiri.
      </p>
    </div>
  );
}
