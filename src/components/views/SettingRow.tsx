import type { ReactNode } from "react";
import { Toggle } from "../ui";

export function SettingRow({ title, desc, checked, onChange, children }: {
  title: string;
  desc: string;
  checked?: boolean;
  onChange?: (v: boolean) => void;
  children?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-4 py-4">
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-slate-900">{title}</p>
        <p className="text-xs text-slate-500">{desc}</p>
      </div>
      {children}
      {onChange && <Toggle checked={!!checked} onChange={onChange} />}
    </div>
  );
}
