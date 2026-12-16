import type { Settings } from "@/lib/settings";
import { PageHeader, Panel, cn, inputCls } from "../ui";
import { SettingRow } from "./SettingRow";

type Props = { s: Settings; set: <K extends keyof Settings>(k: K, v: Settings[K]) => void };

export function JagaAfk({ s, set }: Props) {
  return (
    <div className="max-w-4xl space-y-4">
      <PageHeader title="Jaga AFK" desc="Roblox mengeluarkan pemain yang diam ±20 menit. Atur cara RoMulti menjaga sesi tetap hidup." />

      <Panel title="Anti-AFK & rejoin">
        <SettingRow title="Anti-AFK" desc="Kirim input kecil ke tiap jendela sebelum batas idle." checked={s.antiAfk} onChange={(v) => set("antiAfk", v)} />
        <SettingRow title="Metode input" desc="Gerakan yang dikirim.">
          <div className="flex overflow-hidden rounded-[5px] border border-zinc-300">
            {(["lompat", "gerak", "klik"] as const).map((m) => (
              <button
                key={m}
                onClick={() => set("afkMethod", m)}
                className={cn("h-7 border-r border-zinc-300 px-3 text-[12px] last:border-0", s.afkMethod === m ? "bg-zinc-900 text-white" : "bg-white text-zinc-600 hover:bg-zinc-50")}
              >
                {m}
              </button>
            ))}
          </div>
        </SettingRow>
        <SettingRow title="Interval" desc="Jarak antar input. Harus di bawah 20 menit.">
          <select className={cn(inputCls, "font-mono")} value={s.afkInterval} onChange={(e) => set("afkInterval", Number(e.target.value))}>
            {[5, 10, 15, 18].map((m) => <option key={m} value={m}>{m} mnt</option>)}
          </select>
        </SettingRow>
        <SettingRow title="Auto rejoin" desc="Masuk ulang otomatis saat terputus atau crash." checked={s.autoRejoin} onChange={(v) => set("autoRejoin", v)} />
        <SettingRow title="Restart berkala" desc="Tutup & buka ulang client agar memori tidak menumpuk." checked={s.periodicRestart} onChange={(v) => set("periodicRestart", v)}>
          {s.periodicRestart && (
            <select className={cn(inputCls, "font-mono")} value={s.restartHours} onChange={(e) => set("restartHours", Number(e.target.value))}>
              {[2, 4, 6, 12].map((h) => <option key={h} value={h}>tiap {h} jam</option>)}
            </select>
          )}
        </SettingRow>
      </Panel>

      <Panel title="Hemat sumber daya">
        <SettingRow title="Batas FPS" desc="FPS rendah = CPU/GPU lebih dingin.">
          <input type="range" min={5} max={60} step={5} value={s.fpsCap} onChange={(e) => set("fpsCap", Number(e.target.value))} className="w-32 accent-brand" />
          <span className="w-10 text-right font-mono text-[12px] text-zinc-700">{s.fpsCap}</span>
        </SettingRow>
        <SettingRow title="Grafik minimum" desc="Paksa kualitas grafik level 1." checked={s.lowGraphics} onChange={(v) => set("lowGraphics", v)} />
        <SettingRow title="Bisukan audio" desc="Matikan suara semua client." checked={s.muteAudio} onChange={(v) => set("muteAudio", v)} />
        <SettingRow title="Mode tidur" desc="Kecilkan semua jendela & turunkan prioritas proses." checked={s.sleepMode} onChange={(v) => set("sleepMode", v)} />
      </Panel>

      <Panel title="Notifikasi">
        <SettingRow title="Discord webhook" desc="Kirim pesan saat akun terputus atau crash." checked={s.discord} onChange={(v) => set("discord", v)} />
        {s.discord && (
          <div className="px-3 pb-3">
            <input value={s.webhook} onChange={(e) => set("webhook", e.target.value)} placeholder="https://discord.com/api/webhooks/…" className={cn(inputCls, "w-full font-mono")} />
          </div>
        )}
      </Panel>
    </div>
  );
}
