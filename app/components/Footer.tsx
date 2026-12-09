import { timelineData } from "../data/timelineData";

const phaseCount = timelineData.length;
const stepCount = timelineData.reduce((n, p) => n + p.steps.length, 0);

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-sunken)]">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          <div>
            <h2 className="text-sm font-bold mb-2">ProKitchens</h2>
            <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
              Infrastructure mondiale pour la F&amp;B. 30+ pays, 350+
              propriétés.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-bold mb-2">Cette chronologie</h2>
            <ul className="text-[13px] text-[var(--text-secondary)] space-y-1">
              <li>{phaseCount} phases</li>
              <li>{stepCount} jalons détaillés</li>
              <li>2 à 12 mois de déploiement</li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-bold mb-2">Aller plus loin</h2>
            <a
              href="#"
              className="text-[13px] font-semibold text-[var(--brand-deep)] dark:text-[var(--brand)] hover:underline underline-offset-4"
            >
              Demander une consultation →
            </a>
          </div>
        </div>
        <p className="text-[11px] text-[var(--text-muted)] border-t border-[var(--border)] pt-6">
          © 2025 ProKitchens. Infrastructure pour une meilleure alimentation.
        </p>
      </div>
    </footer>
  );
}
