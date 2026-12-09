"use client";

import { useState } from "react";
import { ChevronDown, CalendarDays, User, AlertTriangle } from "lucide-react";
import { Phase, phaseAccents } from "../data/timelineData";

interface TimelineItemProps {
  phase: Phase;
  index: number;
}

export default function TimelineItem({ phase, index }: TimelineItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const ramp = phaseAccents[index] ?? phaseAccents[phaseAccents.length - 1];
  const accent = `light-dark(${ramp.light}, ${ramp.dark})`;
  const accentSoft = `light-dark(${ramp.light}1F, ${ramp.dark}2E)`;

  return (
    <div className="flex gap-4">
      {/* Rail node */}
      <div className="flex-shrink-0 pt-4">
        <div
          className="w-10 h-10 rounded-full grid place-items-center text-white text-[13px] font-bold font-[family-name:var(--font-display)] ring-4 ring-[var(--bg)] transition-transform duration-200"
          style={{
            backgroundColor: accent,
            transform: isOpen ? "scale(1.08)" : undefined,
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </div>
      </div>

      {/* Card */}
      <div className="flex-1 min-w-0">
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          className="w-full text-left rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] px-5 py-4 transition-colors duration-200 group"
          style={
            isOpen
              ? { borderColor: accent, boxShadow: "var(--shadow-md)" }
              : undefined
          }
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2
                className="text-lg sm:text-xl font-bold mb-1 text-pretty"
                style={{ color: isOpen ? accent : undefined }}
              >
                {phase.title}
              </h2>
              <p className="text-[13px] text-[var(--text-secondary)]">
                {phase.description}
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-2.5">
                <span
                  className="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold"
                  style={{ backgroundColor: accentSoft, color: accent }}
                >
                  {phase.duration}
                </span>
                <span className="text-[11px] text-[var(--text-muted)]">
                  {phase.steps.length} jalons
                </span>
              </div>
            </div>
            <ChevronDown
              className="w-5 h-5 flex-shrink-0 mt-1 transition-transform duration-300 text-[var(--text-muted)] group-hover:text-[var(--text-secondary)]"
              style={{
                transform: isOpen ? "rotate(180deg)" : undefined,
                color: isOpen ? accent : undefined,
              }}
            />
          </div>

          {isOpen && (
            <ol className="mt-5 pt-5 border-t border-[var(--border)] space-y-4">
              {phase.steps.map((step, idx) => (
                <li
                  key={idx}
                  className="flex gap-3"
                  style={{
                    opacity: 0,
                    animation: `fadeInUp .35s ease ${idx * 45}ms forwards`,
                  }}
                >
                  <span
                    className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full grid place-items-center text-[10px] font-bold tabular-nums"
                    style={{ backgroundColor: accentSoft, color: accent }}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[14px] font-medium text-[var(--text-primary)] leading-snug mb-1.5">
                      {step.step}
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[var(--text-secondary)]">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                        {step.calendar}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                        {step.responsible}
                      </span>
                    </div>
                    {step.risk && (
                      <p className="mt-2 inline-flex items-start gap-1.5 text-[12px] text-[#8A4B1E] dark:text-[#E8A87C] bg-[#F5A62312] rounded-md px-2 py-1">
                        <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0 mt-px" />
                        {step.risk}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          )}
        </button>
      </div>
    </div>
  );
}
