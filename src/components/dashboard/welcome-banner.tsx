import { ReactNode } from "react";

export function WelcomeBanner({ title, subtitle, actions }: { title: string; subtitle: string; actions: ReactNode }) {
  return (
    <section className="welcome-gradient rounded-lg p-5 text-white shadow-lg md:p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-[28px] font-bold leading-tight">{title}</h1>
          <p className="mt-1 text-sm text-white/82">{subtitle}</p>
        </div>
        <div className="flex flex-wrap gap-2">{actions}</div>
      </div>
    </section>
  );
}
