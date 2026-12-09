"use client";

import { useEffect, useRef, useState } from "react";
import TimelineItem from "./TimelineItem";
import { timelineData } from "../data/timelineData";

const phaseCount = timelineData.length;
const stepCount = timelineData.reduce((n, p) => n + p.steps.length, 0);

export default function Timeline() {
  const [visible, setVisible] = useState<Set<number>>(new Set());
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        setVisible((prev) => {
          const next = new Set(prev);
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const i = itemsRef.current.indexOf(entry.target as HTMLDivElement);
              if (i !== -1) next.add(i);
            }
          });
          return next;
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    itemsRef.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="flex-1 max-w-5xl mx-auto w-full px-6 pb-24">
      {/* Compact intro — context without stealing the first screen */}
      <div className="pt-7 pb-6">
        <p className="text-[11px] font-bold tracking-[0.18em] text-[var(--brand-deep)] dark:text-[var(--brand)] mb-2">
          DE LA PRÉPARATION À L&apos;OUVERTURE
        </p>
        <h1 className="text-[28px] sm:text-[34px] font-extrabold mb-2.5 max-w-2xl">
          Lancer une dark kitchen, étape par étape.
        </h1>
        <p className="text-[14px] text-[var(--text-secondary)] max-w-xl leading-relaxed mb-3.5">
          Chaque phase, sa durée réelle, qui fait quoi, et les pièges qui
          décalent une ouverture.
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[var(--text-secondary)]">
          <span>
            <strong className="text-[var(--text-primary)] font-semibold">
              {phaseCount}
            </strong>{" "}
            phases
          </span>
          <span className="text-[var(--border-strong)]">·</span>
          <span>
            <strong className="text-[var(--text-primary)] font-semibold">
              {stepCount}
            </strong>{" "}
            jalons
          </span>
          <span className="text-[var(--border-strong)]">·</span>
          <span>
            <strong className="text-[var(--text-primary)] font-semibold">
              2 à 12
            </strong>{" "}
            mois
          </span>
        </div>
      </div>

      {/* Rail + phases */}
      <div className="relative">
        <div
          aria-hidden
          className="absolute left-[19px] top-3 bottom-3 w-px bg-gradient-to-b from-[#1A4E58] via-[#D9A441] to-[#C0402F] opacity-30"
        />
        <div className="space-y-3">
          {timelineData.map((phase, index) => (
            <div
              key={phase.id}
              ref={(el) => {
                itemsRef.current[index] = el;
              }}
              style={{
                opacity: visible.has(index) ? 1 : 0,
                transform: visible.has(index) ? "none" : "translateY(14px)",
                transition: `opacity .5s ease ${Math.min(index, 4) * 60}ms, transform .5s ease ${Math.min(index, 4) * 60}ms`,
              }}
            >
              <TimelineItem phase={phase} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
