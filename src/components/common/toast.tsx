"use client";

import { CheckCircle2, X } from "lucide-react";

export function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-lg border border-green-100 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-xl">
      <CheckCircle2 className="h-5 w-5 text-green-600" />
      <span>{message}</span>
      <button aria-label="Dismiss notification" onClick={onClose} className="rounded p-1 text-slate-400 hover:bg-slate-100">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
