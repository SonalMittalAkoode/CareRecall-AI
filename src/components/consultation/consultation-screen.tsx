"use client";

import { Mic, Pause, Play, Plus, Save, Square, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { patients, transcript } from "@/mocks/clinic";
import { StatusBadge } from "@/components/common/status-badge";
import { Toast } from "@/components/common/toast";

export function ConsultationScreen() {
  const [status, setStatus] = useState("Ready");
  const [seconds, setSeconds] = useState(0);
  const [shown, setShown] = useState<string[]>([]);
  const [tab, setTab] = useState("Notes");
  const [summaryStatus, setSummaryStatus] = useState("Review Required");
  const [toast, setToast] = useState("");
  const [medicines, setMedicines] = useState([{ name: "Metformin", dosage: "500 mg", frequency: "Twice daily", duration: "14 days" }]);

  useEffect(() => {
    if (status !== "Recording") return;
    const timer = window.setInterval(() => {
      setSeconds((value) => value + 1);
      setShown((value) => transcript.slice(0, Math.min(transcript.length, value.length + 1)));
    }, 1200);
    return () => window.clearInterval(timer);
  }, [status]);

  return (
    <div className="space-y-5">
      <div><h1 className="text-[28px] font-bold">Consultation - Ananya Sharma</h1><p className="text-sm text-slate-500">Static recording simulation, transcript, summary, prescription and follow-up workflow.</p></div>
      <section className="grid gap-4 xl:grid-cols-[300px_1fr_360px]">
        <aside className="card p-5">
          <h2 className="text-xl font-semibold">Patient details</h2>
          <div className="mt-4 flex items-center gap-3"><div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-800">A</div><div><p className="font-semibold">{patients[0].name}</p><p className="text-sm text-slate-500">{patients[0].age} years, {patients[0].gender}</p></div></div>
          <div className="mt-5 space-y-3">{["Contact: +91 98765 43210", "Patient ID: patient-001", "Allergies: Penicillin", "Conditions: Type 2 Diabetes", "Medication: Metformin", "Past visits: 4"].map((item) => <p key={item} className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700">{item}</p>)}</div>
        </aside>
        <main className="card p-5">
          <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-semibold">Consultation</h2><StatusBadge status={status === "Completed" ? "Completed" : status === "Recording" ? "In Consultation" : "Draft"} /></div>
          <div className="mt-4 rounded-lg bg-slate-950 p-5 text-white">
            <div className="flex items-center gap-3"><span className={status === "Recording" ? "h-3 w-3 animate-pulse rounded-full bg-red-500" : "h-3 w-3 rounded-full bg-slate-500"} /><Mic className="h-5 w-5" /><span className="font-semibold">{status}</span><span className="ml-auto font-mono">{String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}</span></div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button onClick={() => setStatus("Recording")} className="rounded-lg bg-green-600 px-3 py-2 text-sm font-semibold"><Play className="mr-2 inline h-4 w-4" />Start Recording</button>
              <button onClick={() => setStatus("Paused")} className="rounded-lg bg-amber-500 px-3 py-2 text-sm font-semibold"><Pause className="mr-2 inline h-4 w-4" />Pause</button>
              <button onClick={() => setStatus("Recording")} className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold">Resume</button>
              <button onClick={() => { setStatus("Completed"); setToast("Transcript saved locally"); }} className="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold"><Square className="mr-2 inline h-4 w-4" />Stop</button>
              <select aria-label="Language" className="rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-sm"><option>English</option><option>Hindi</option><option>Marathi</option></select>
            </div>
          </div>
          <div className="mt-4 space-y-3">{shown.length ? shown.map((line) => <p key={line} className="rounded-lg border border-slate-100 bg-blue-50 p-3 text-sm text-slate-700">{line}</p>) : <p className="rounded-lg border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">Start recording to display predefined transcript messages.</p>}</div>
        </main>
        <aside className="card p-5">
          <h2 className="text-xl font-semibold">Consultation tools</h2>
          <div className="mt-4 grid grid-cols-2 gap-2">{["Notes", "Summary", "Prescription", "Follow-up"].map((item) => <button key={item} onClick={() => setTab(item)} className={tab === item ? "btn-primary px-3 py-2 text-sm" : "btn-muted px-3 py-2 text-sm"}>{item}</button>)}</div>
          <div className="mt-4">{tab === "Notes" && <div><label className="text-sm font-semibold">Clinical notes</label><textarea className="mt-2 h-40 w-full rounded-lg border border-slate-200 p-3 text-sm" defaultValue="Patient feels better but reports mild dizziness before breakfast." /><button onClick={() => setToast("Note saved")} className="btn-primary mt-3 inline-flex px-3 py-2 text-sm"><Save className="mr-2 h-4 w-4" />Save note</button></div>}{tab === "Summary" && <div className="space-y-3"><StatusBadge status={summaryStatus} /><p className="rounded-lg bg-slate-50 p-3 text-sm">Diabetes follow-up with improved fasting readings. Continue Metformin and hydration guidance. Review glucose log in two weeks.</p><button className="btn-muted px-3 py-2 text-sm">Edit</button><button className="btn-soft ml-2 px-3 py-2 text-sm">Save Draft</button><button onClick={() => setSummaryStatus("Approved")} className="btn-primary ml-2 px-3 py-2 text-sm">Approve Summary</button></div>}{tab === "Prescription" && <div className="space-y-3">{medicines.map((medicine, index) => <div key={index} className="rounded-lg border border-slate-100 p-3"><input aria-label="Medicine" value={medicine.name} onChange={(event) => setMedicines(medicines.map((item, itemIndex) => itemIndex === index ? { ...item, name: event.target.value } : item))} className="mb-2 w-full rounded border border-slate-200 px-2 py-1 text-sm" /><div className="grid grid-cols-3 gap-2"><input aria-label="Dosage" defaultValue={medicine.dosage} className="rounded border border-slate-200 px-2 py-1 text-xs" /><input aria-label="Frequency" defaultValue={medicine.frequency} className="rounded border border-slate-200 px-2 py-1 text-xs" /><input aria-label="Duration" defaultValue={medicine.duration} className="rounded border border-slate-200 px-2 py-1 text-xs" /></div><button onClick={() => setMedicines(medicines.filter((_, itemIndex) => itemIndex !== index))} className="mt-2 text-xs font-semibold text-red-600"><Trash2 className="mr-1 inline h-3 w-3" />Remove</button></div>)}<button onClick={() => setMedicines([...medicines, { name: "Vitamin D3", dosage: "60k IU", frequency: "Weekly", duration: "4 weeks" }])} className="btn-soft px-3 py-2 text-sm"><Plus className="mr-2 inline h-4 w-4" />Add medicine row</button><button onClick={() => setToast("Prescription approved and locked")} className="btn-primary ml-2 px-3 py-2 text-sm">Approve and Lock</button></div>}{tab === "Follow-up" && <div className="space-y-3"><label className="flex items-center gap-2 text-sm"><input type="checkbox" defaultChecked /> Follow-up required</label><input aria-label="Date" type="date" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" /><input aria-label="Time" type="time" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" /><textarea aria-label="Reason" className="h-24 w-full rounded-lg border border-slate-200 p-3 text-sm" defaultValue="Review glucose readings and dizziness." /><label className="flex items-center gap-2 text-sm"><input type="checkbox" defaultChecked /> Send WhatsApp reminder</label><button onClick={() => setToast("Follow-up scheduled")} className="btn-primary px-3 py-2 text-sm">Submit follow-up</button></div>}</div>
        </aside>
      </section>
      {toast && <Toast message={toast} onClose={() => setToast("")} />}
    </div>
  );
}
