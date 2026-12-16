"use client";

import { useRef, useState } from "react";
import type { CaseStudy } from "@/content/case-studies";
import { CaseStudyComparisonScene } from "@/components/work/CaseStudyVisuals";

export interface BeforeAfterSliderProps {
  readonly slug: CaseStudy["slug"];
  readonly clientName: string;
}

function clampPercentage(value: number): number {
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function BeforeAfterSlider({
  slug,
  clientName,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const stageRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  function updateFromClientX(clientX: number) {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) {
      return;
    }
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setPosition(clampPercentage(ratio));
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    isDraggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!isDraggingRef.current) {
      return;
    }
    updateFromClientX(event.clientX);
  }

  function handlePointerUp(event: React.PointerEvent<HTMLDivElement>) {
    if (!isDraggingRef.current) {
      return;
    }
    isDraggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-muted">
        <span>Kiri: Sesudah redesign ({position}%)</span>
        <span>Kanan: Sebelum redesign ({100 - position}%)</span>
      </div>

      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative min-h-56 touch-none select-none overflow-hidden rounded-3xl border border-border bg-background sm:min-h-60"
      >
        {/* Base layer: Before state */}
        <div className="p-5 sm:p-6">
          <div className="mb-3 flex justify-end">
            <span className="rounded-md border border-border bg-background px-2.5 py-0.5 text-xs font-semibold text-muted">
              Sebelum
            </span>
          </div>
          <CaseStudyComparisonScene slug={slug} mode="before" />
        </div>

        {/* Clipped overlay: After state clipped cleanly without text reflow */}
        <div
          className="absolute inset-0 bg-background p-5 sm:p-6"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          aria-hidden="true"
        >
          <div className="mb-3 flex justify-start">
            <span className="rounded-md border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent">
              Sesudah
            </span>
          </div>
          <CaseStudyComparisonScene slug={slug} mode="after" />
        </div>

        {/* Divider line and handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-accent"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        >
          <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-accent bg-background shadow-sm">
            <svg
              viewBox="0 0 20 20"
              className="h-4 w-4 text-accent"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 6l-4 4 4 4M13 6l4 4-4 4" />
            </svg>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
        <label
          htmlFor={`slider-${slug}`}
          className="text-sm font-medium text-foreground"
        >
          Posisi slider perbandingan {clientName}
        </label>
        <input
          id={`slider-${slug}`}
          type="range"
          min={0}
          max={100}
          value={position}
          aria-valuetext={`${position}% Sesudah, ${100 - position}% Sebelum`}
          onChange={(event) => setPosition(Number(event.target.value))}
          className="h-6 flex-1 accent-accent"
        />
      </div>
    </div>
  );
}
