"use client";

import { ClockPreview } from "@/components/clock-preview";
import { CustomizationPanel } from "@/components/customization-panel";
import { defaultConfig, presets } from "@/lib/clock-presets";
import type { ClockConfig } from "@/types/clock";
import { useState } from "react";

export default function Home() {
  const [config, setConfig] = useState<ClockConfig>(defaultConfig);

  const handleUpdate = (partial: Partial<ClockConfig>) => {
    setConfig((prev) => ({ ...prev, ...partial }));
  };

  const handleApplyPreset = (presetConfig: ClockConfig) => {
    setConfig({ ...presetConfig });
  };

  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-12 px-4 pb-24 pt-16 sm:px-6 lg:px-10">
      <header className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-10 shadow-[0_40px_120px_-40px_rgba(15,15,45,0.75)] backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.65em] text-white/60">
              OnePlus Clock Studio
            </p>
            <h1 className="text-3xl font-semibold text-white sm:text-4xl">
              Craft Extreme Oxygen OS Clock Widgets With Live Preview
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs text-white/70">
              Layout: <span className="font-semibold text-white">{config.layout.toUpperCase()}</span>
            </div>
            <div className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs text-white/70">
              Typeface: <span className="font-semibold text-white">{config.fontFamily.toUpperCase()}</span>
            </div>
          </div>
        </div>
        <p className="max-w-3xl text-sm text-white/70">
          Dial in a bespoke OnePlus-style clock widget, experiment with neon gradients,
          glassmorphism, analog orbits, and typographic personalities. Everything
          updates live so you can export the perfect homescreen-ready widget in seconds.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div className="flex flex-col items-center gap-8">
          <ClockPreview config={config} />
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5 text-center text-xs text-white/65 backdrop-blur-lg">
            Try switching layouts, then adjust neon glow, gradient direction, and texture
            for an Oxygen OS widget that matches your wallpaper perfectly.
          </div>
        </div>
        <CustomizationPanel
          config={config}
          presets={presets}
          onUpdate={handleUpdate}
          onApplyPreset={handleApplyPreset}
        />
      </section>
    </main>
  );
}
