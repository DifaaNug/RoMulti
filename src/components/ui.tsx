import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { Account, Status } from "@/lib/data";
import { statusLabel } from "@/lib/data";

export const cn = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-2xl border border-slate-200 bg-white shadow-sm", className)}>{children}</div>;
}

type Variant = "primary" | "secondary" | "ghost" | "danger";
const variants: Record<Variant, string> = {
  primary: "bg-emerald-500 text-white hover:bg-emerald-600 shadow-sm shadow-emerald-500/20",
  secondary: "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50",
  ghost: "text-slate-500 hover:bg-slate-100 hover:text-slate-700",
  danger: "bg-rose-50 text-rose-600 hover:bg-rose-100",
};

export function Button({ variant = "primary", className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}

export function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn("relative h-6 w-11 shrink-0 rounded-full transition", checked ? "bg-emerald-500" : "bg-slate-200")}
    >
      <span className={cn("absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition", checked && "translate-x-5")} />
    </button>
  );
}

const statusStyle: Record<Status, string> = {
  idle: "bg-slate-100 text-slate-500",
  launching: "bg-amber-50 text-amber-600",
  ingame: "bg-emerald-50 text-emerald-600",
  disconnected: "bg-rose-50 text-rose-600",
};
const dotStyle: Record<Status, string> = {
  idle: "bg-slate-300",
  launching: "bg-amber-400 animate-pulse",
  ingame: "bg-emerald-500",
  disconnected: "bg-rose-500 animate-pulse",
};

export function StatusDot({ status }: { status: Status }) {
  return <span className={cn("inline-block h-2 w-2 rounded-full", dotStyle[status])} />;
}

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium", statusStyle[status])}>
      <StatusDot status={status} />
      {statusLabel[status]}
    </span>
  );
}

export function Avatar({ account, size = "md" }: { account: Account; size?: "sm" | "md" | "lg" }) {
  const s = { sm: "h-8 w-8 text-xs", md: "h-11 w-11 text-sm", lg: "h-14 w-14 text-base" }[size];
  return (
    <div className={cn("flex shrink-0 items-center justify-center rounded-full font-semibold text-white ring-2 ring-white", account.color, s)}>
      {account.display.slice(0, 2).toUpperCase()}
    </div>
  );
}

export function PageHeader({ title, desc, action }: { title: string; desc: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h1>
        <p className="mt-1 text-sm text-slate-500">{desc}</p>
      </div>
      {action}
    </div>
  );
}
