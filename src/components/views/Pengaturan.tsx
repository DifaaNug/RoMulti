import type { Settings } from "@/lib/settings";
import { PageHeader, Panel, inputCls } from "../ui";
import { SettingRow } from "./SettingRow";

type Props = { s: Settings; set: <K extends keyof Settings>(k: K, v: Settings[K]) => void };

export function Pengaturan({ s, set }: Props) {
  return (
    <div className="max-w-4xl space-y-4">
      <PageHeader title="Pengaturan" desc="Preferensi aplikasi." />
      <Panel title="Umum">
        <SettingRow title="Multi Roblox" desc="Izinkan beberapa client terbuka bersamaan. Tutup Roblox sebelum mengubah." checked={s.multiRoblox} onChange={(v) => set("multiRoblox", v)} />
        <SettingRow title="Jalan saat Windows menyala" desc="Buka RoMulti otomatis setelah login Windows." checked={s.startWithWindows} onChange={(v) => set("startWithWindows", v)} />
        <SettingRow title="Kecilkan ke tray" desc="Tombol tutup menyembunyikan jendela, sesi tetap jalan." checked={s.minimizeToTray} onChange={(v) => set("minimizeToTray", v)} />
        <SettingRow title="Bahasa" desc="Bahasa antarmuka.">
          <select value={s.language} onChange={(e) => set("language", e.target.value as Settings["language"])} className={inputCls}>
            <option value="id">Indonesia</option>
            <option value="en">English</option>
          </select>
        </SettingRow>
      </Panel>
      <p className="font-mono text-[11px] text-zinc-400">romulti v0.1.0 · tidak berafiliasi dengan Roblox Corporation · gunakan hanya dengan akun milik sendiri</p>
    </div>
  );
}
