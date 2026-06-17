"use client";

import { Send, Sparkles } from "lucide-react";
import { useState } from "react";
import { messages, patients } from "@/mocks/clinic";
import { StatusBadge } from "@/components/common/status-badge";

export function WhatsAppPage() {
  const [selected, setSelected] = useState(messages[0]);
  const [draft, setDraft] = useState("");
  const [thread, setThread] = useState(selected.thread);

  function choose(id: string) {
    const next = messages.find((message) => message.id === id) ?? messages[0];
    setSelected(next);
    setThread(next.thread);
  }

  function send() {
    if (!draft.trim()) return;
    setThread([...thread, { from: "clinic", text: draft, status: "Sent" }]);
    setDraft("");
  }

  return (
    <div className="space-y-5">
      <div><h1 className="text-[28px] font-bold">WhatsApp conversations</h1><p className="text-sm text-slate-500">Frontend-only inbox for appointment requests, reminders and prescription sharing.</p></div>
      <section className="grid min-h-[650px] gap-4 xl:grid-cols-[310px_1fr_310px]">
        <aside className="card overflow-hidden">
          <div className="border-b border-slate-100 p-4"><h2 className="text-base font-semibold">Conversations</h2></div>
          {messages.map((message) => <button key={message.id} onClick={() => choose(message.id)} className="block w-full border-b border-slate-100 p-4 text-left hover:bg-blue-50"><div className="flex items-center justify-between"><p className="font-semibold">{message.patient}</p><StatusBadge status={message.status} /></div><p className="mt-1 text-sm text-slate-500">{message.request}</p></button>)}
        </aside>
        <main className="card flex flex-col overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 p-4"><div><h2 className="font-semibold">{selected.patient}</h2><p className="text-sm text-slate-500">{selected.phone}</p></div><StatusBadge status="Connected" /></div>
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#eef7f2] p-4">
            {thread.map((message, index) => <div key={`${message.text}-${index}`} className={message.from === "clinic" ? "ml-auto max-w-[78%] rounded-lg bg-blue-600 p-3 text-sm text-white" : "max-w-[78%] rounded-lg bg-white p-3 text-sm text-slate-800 shadow-sm"}><p>{message.text}</p><p className="mt-1 text-right text-[11px] opacity-70">{message.status}</p></div>)}
          </div>
          <div className="border-t border-slate-100 p-4">
            <div className="mb-3 flex flex-wrap gap-2">{["Confirm 09:00 AM", "Send reminder", "Share prescription"].map((template) => <button key={template} onClick={() => setDraft(template)} className="btn-soft inline-flex items-center gap-2 px-3 py-1.5 text-xs"><Sparkles className="h-3.5 w-3.5" />{template}</button>)}</div>
            <label className="flex gap-2"><span className="sr-only">Type WhatsApp message</span><input value={draft} onChange={(event) => setDraft(event.target.value)} className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100" placeholder="Type a temporary message" /><button onClick={send} className="btn-primary flex items-center gap-2 px-4 py-2 text-sm"><Send className="h-4 w-4" />Send</button></label>
          </div>
        </main>
        <aside className="card p-5">
          <h2 className="text-base font-semibold">Patient information</h2>
          <div className="mt-4 space-y-3">{Object.entries(patients[0]).map(([key, value]) => <div key={key} className="rounded-lg bg-slate-50 p-3"><p className="text-xs font-semibold uppercase text-slate-400">{key}</p><p className="mt-1 text-sm font-semibold text-slate-700">{value}</p></div>)}</div>
        </aside>
      </section>
    </div>
  );
}
