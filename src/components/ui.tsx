import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { Status } from "@/lib/data";
import { statusLabel } from "@/lib/data";

export const cn = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

type Variant = "primary" | "secondary" | "ghost" | "danger";
const variants: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark border border-brand-dark/20",
  secondary: "bg-white text-zinc-800 border border-zinc-300 hover:bg-zinc-50 hover:border-zinc-400",
  ghost: "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900",
  danger: "bg-white text-brand border border-zinc-300 hover:border-brand hover:bg-brand-soft",
};

export function Button({ variant = "secondary", className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      className={cn(
        "inline-flex h-7 items-center justify-center gap-1.5 rounded-[5px] px-2.5 text-[12px] font-medium whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-40",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded-[3px] border border-zinc-200 bg-zinc-50 px-1 font-mono text-[10px] leading-4 text-zinc-500">{children}</kbd>
  );
}

export function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn("relative h-4 w-7 shrink-0 rounded-full transition-colors", checked ? "bg-brand" : "bg-zinc-300")}
    >
      <span className={cn("absolute top-0.5 left-0.5 h-3 w-3 rounded-full bg-white transition-transform", checked && "translate-x-3")} />
    </button>
  );
}

const dot: Record<Status, string> = {
  idle: "bg-zinc-300",
  launching: "bg-amber-500 animate-pulse",
  ingame: "bg-emerald-500",
  disconnected: "bg-brand animate-pulse",
};

export function StatusText({ status }: { status: Status }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 font-mono text-[11px]", status === "idle" ? "text-zinc-400" : "text-zinc-700")}>
      <span className={cn("h-1.5 w-1.5 rounded-[1px]", dot[status])} />
      {statusLabel[status]}
    </span>
  );
}

export function Initials({ name, className }: { name: string; className?: string }) {
  return (
    <span className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-[4px] bg-zinc-100 font-mono text-[10px] font-semibold text-zinc-600 ring-1 ring-zinc-200", className)}>
      {name.replace(/[^a-zA-Z0-9]/g, "").slice(0, 2).toUpperCase()}
    </span>
  );
}

export function Panel({ title, action, children, className }: { title?: ReactNode; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-[6px] border border-zinc-200 bg-white", className)}>
      {title && (
        <header className="flex h-9 items-center justify-between gap-2 border-b border-zinc-200 px-3">
          <h2 className="text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">{title}</h2>
          {action}
        </header>
      )}
      {children}
    </section>
  );
}

export function PageHeader({ title, desc, action }: { title: string; desc: string; action?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-[18px] font-semibold tracking-tight text-zinc-900">{title}</h1>
        <p className="mt-0.5 text-zinc-500">{desc}</p>
      </div>
      {action}
    </div>
  );
}

export const inputCls =
  "h-7 rounded-[5px] border border-zinc-300 bg-white px-2 text-[12px] text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-zinc-900";
