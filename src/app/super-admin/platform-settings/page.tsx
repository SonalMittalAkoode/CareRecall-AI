"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import { Toast } from "@/components/common/toast";

const tabs = ["General", "Clinic Defaults", "Subscription Plans", "WhatsApp Defaults", "Storage Defaults", "Notifications", "System Appearance"];

const fields: Record<string, string[]> = {
  General: ["Platform Name", "Support Email", "Support Phone", "Default Timezone", "Default Language"],
  "Clinic Defaults": ["Default Appointment Duration", "Default Working Hours", "Default Patient ID Format", "Default Prescription Format"],
  "Subscription Plans": ["Basic Monthly Price", "Professional Monthly Price", "Enterprise Monthly Price", "Trial Duration"],
  "WhatsApp Defaults": ["Default Reminder Window", "Summary Sharing Template", "Prescription Sharing Template", "Retry Attempts"],
  "Storage Defaults": ["Default Storage Limit", "Warning Threshold", "Critical Threshold", "Backup Frequency"],
  Notifications: ["New Clinic Registration", "Subscription Expiry", "Storage Warning", "WhatsApp Disconnection", "Platform Alert"],
  "System Appearance": ["Primary Color", "Sidebar Theme", "Table Density", "Default Dashboard"],
};

export default function PlatformSettingsPage() {
  const [active, setActive] = useState(tabs[0]);
  const [toast, setToast] = useState("");

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div><h1 className="text-[28px] font-bold">Platform Settings</h1><p className="mt-1 text-sm text-slate-500">Static frontend settings for platform-wide defaults.</p></div>
        <button onClick={() => setToast("Platform settings saved")} className="btn-primary inline-flex items-center gap-2 px-4 py-2 text-sm"><Save className="h-4 w-4" /> Save Settings</button>
      </div>
      <div className="card flex gap-2 overflow-x-auto p-2">
        {tabs.map((tab) => <button key={tab} onClick={() => setActive(tab)} className={`rounded-lg px-3 py-2 text-sm font-semibold ${active === tab ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"}`}>{tab}</button>)}
      </div>
      <form className="card p-5">
        <h2 className="text-xl font-semibold">{active}</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {fields[active].map((field, index) => (
            <label key={field} className="text-sm font-semibold text-slate-700">
              {field}
              {active === "Notifications" ? (
                <select className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100"><option>Enabled</option><option>Disabled</option></select>
              ) : (
                <input defaultValue={defaultValue(field, index)} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100" />
              )}
            </label>
          ))}
        </div>
      </form>
      {toast && <Toast message={toast} onClose={() => setToast("")} />}
    </div>
  );
}

function defaultValue(field: string, index: number) {
  const values: Record<string, string> = {
    "Platform Name": "CareRecall AI",
    "Support Email": "support@carerecall.ai",
    "Support Phone": "+91 80 4567 8900",
    "Default Timezone": "Asia/Kolkata",
    "Default Language": "English",
    "Default Appointment Duration": "20 minutes",
    "Default Working Hours": "09:00 - 18:00",
    "Default Patient ID Format": "CR-{clinic}-{sequence}",
    "Default Prescription Format": "CareRecall Standard",
    "Default Storage Limit": "300 GB",
    "Warning Threshold": "75%",
    "Critical Threshold": "90%",
    "Backup Frequency": "Daily",
  };
  return values[field] ?? `Static setting ${index + 1}`;
}
