import { Bell, ShieldCheck, Zap } from "lucide-react";
import type { ReactNode } from "react";
import type { Settings } from "@/lib/settings";
import { Card, PageHeader, cn } from "../ui";
import { SettingRow } from "./SettingRow";

type Props = { s: Settings; set: <K extends keyof Settings>(k: K, v: Settings[K]) => void };

function Section({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <Card className="p-5">
      <div className="mb-1 flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">{icon}</span>
        <h2 className="font-semibold text-slate-900">{title}</h2>
      </div>
      <div className="divide-y divide-slate-100">{children}</div>
    </Card>
  );
}

const select = "rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-700 outline-none focus:border-emerald-300";

export function JagaAfk({ s, set }: Props) {
  return (
    <div>
      <PageHeader title="Jaga AFK" desc="Atur supaya akun tetap di dalam game 24 jam tanpa kena kick." />
      <div className="grid gap-6 lg:grid-cols-2">
        <Section icon={<ShieldCheck size={16} />} title="Anti-AFK & Rejoin">
          <SettingRow title="Anti-AFK" desc="Kirim gerakan kecil sebelum kick 20 menit Roblox." checked={s.antiAfk} onChange={(v) => set("antiAfk", v)} />
          <SettingRow title="Metode" desc="Gerakan yang dikirim ke setiap jendela.">
            <div className="flex rounded-lg border border-slate-200 p-0.5">
              {(["lompat", "gerak", "klik"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => set("afkMethod", m)}
                  className={cn("rounded-md px-3 py-1 text-xs font-medium capitalize", s.afkMethod === m ? "bg-emerald-500 text-white" : "text-slate-500")}
                >
                  {m}
                </button>
              ))}
            </div>
          </SettingRow>
          <SettingRow title="Interval" desc="Seberapa sering gerakan dikirim.">
            <select className={select} value={s.afkInterval} onChange={(e) => set("afkInterval", Number(e.target.value))}>
              {[5, 10, 15, 18].map((m) => <option key={m} value={m}>{m} menit</option>)}
            </select>
          </SettingRow>
          <SettingRow title="Auto Rejoin" desc="Masuk ulang otomatis kalau terputus atau crash." checked={s.autoRejoin} onChange={(v) => set("autoRejoin", v)} />
          <SettingRow title="Restart berkala" desc="Tutup & buka ulang client supaya tidak berat." checked={s.periodicRestart} onChange={(v) => set("periodicRestart", v)}>
            {s.periodicRestart && (
              <select className={select} value={s.restartHours} onChange={(e) => set("restartHours", Number(e.target.value))}>
                {[2, 4, 6, 12].map((h) => <option key={h} value={h}>tiap {h} jam</option>)}
              </select>
            )}
          </SettingRow>
        </Section>

        <Section icon={<Zap size={16} />} title="Mode Hemat">
          <SettingRow title={`Batas FPS: ${s.fpsCap}`} desc="FPS rendah = CPU & GPU lebih adem.">
            <input type="range" min={5} max={60} step={5} value={s.fpsCap} onChange={(e) => set("fpsCap", Number(e.target.value))} className="w-36 accent-emerald-500" />
          </SettingRow>
          <SettingRow title="Grafik minimum" desc="Paksa kualitas grafik paling rendah." checked={s.lowGraphics} onChange={(v) => set("lowGraphics", v)} />
          <SettingRow title="Bisukan suara" desc="Matikan audio semua client." checked={s.muteAudio} onChange={(v) => set("muteAudio", v)} />
          <SettingRow title="Mode Tidur" desc="Kecilkan semua jendela & turunkan prioritas proses." checked={s.sleepMode} onChange={(v) => set("sleepMode", v)} />
        </Section>

        <Section icon={<Bell size={16} />} title="Notifikasi">
          <SettingRow title="Kirim ke Discord" desc="Kabari kalau ada akun terputus atau crash." checked={s.discord} onChange={(v) => set("discord", v)} />
          {s.discord && (
            <div className="py-4">
              <input
                value={s.webhook}
                onChange={(e) => set("webhook", e.target.value)}
                placeholder="https://discord.com/api/webhooks/…"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-300 focus:ring-4 focus:ring-emerald-100"
              />
            </div>
          )}
        </Section>
      </div>
    </div>
  );
}
