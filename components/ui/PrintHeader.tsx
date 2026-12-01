import { Home } from "lucide-react";
import { formatDateBn } from "@/lib/bn";

/** Branded letterhead that only appears on the printed page / saved PDF. */
export function PrintHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="print-only mb-4 border-b-2 border-emerald-600 pb-3">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-700 text-white">
            <Home size={24} />
          </span>
          <div>
            <p className="text-2xl font-bold leading-tight text-emerald-800">শেখ ভিলা</p>
            <p className="text-sm text-slate-500">পারিবারিক ম্যানেজমেন্ট</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-slate-800">{title}</p>
          {subtitle && <p className="text-sm text-slate-600">{subtitle}</p>}
          <p className="mt-0.5 text-xs text-slate-400">প্রিন্টের তারিখ: {formatDateBn(new Date())}</p>
        </div>
      </div>
    </div>
  );
}
