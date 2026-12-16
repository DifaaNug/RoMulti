import { cn } from "./ui";

export function StatusBar({ items, live }: { items: string[]; live: boolean }) {
  return (
    <footer className="flex h-6 shrink-0 items-center gap-4 border-t border-zinc-200 bg-zinc-50 px-4 font-mono text-[10.5px] text-zinc-500">
      <span className="flex items-center gap-1.5">
        <span className={cn("h-1.5 w-1.5 rounded-full", live ? "bg-emerald-500" : "bg-zinc-300")} />
        {live ? "AFK berjalan" : "siaga"}
      </span>
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
      <span className="ml-auto">tekan 1–6 untuk pindah menu</span>
    </footer>
  );
}
