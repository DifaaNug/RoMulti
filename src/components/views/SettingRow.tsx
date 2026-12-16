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
    <div className="grid grid-cols-[1fr_auto] items-center gap-6 border-b border-zinc-100 px-3 py-3 last:border-0">
      <div>
        <p className="font-medium text-zinc-900">{title}</p>
        <p className="text-[12px] text-zinc-500">{desc}</p>
      </div>
      <div className="flex items-center gap-3">
        {children}
        {onChange && <Toggle checked={!!checked} onChange={onChange} />}
      </div>
    </div>
  );
}
