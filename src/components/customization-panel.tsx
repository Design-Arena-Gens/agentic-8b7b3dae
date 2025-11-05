"use client";

import type { ClockConfig, ClockPreset } from "@/types/clock";
import { cn } from "@/lib/utils";
import { useMemo } from "react";

interface CustomizationPanelProps {
  config: ClockConfig;
  presets: ClockPreset[];
  onUpdate: (partial: Partial<ClockConfig>) => void;
  onApplyPreset: (config: ClockConfig) => void;
}

const fontLabels: Record<ClockConfig["fontFamily"], string> = {
  geist: "Geist Sans",
  teko: "Teko",
  rajdhani: "Rajdhani",
  orbitron: "Orbitron",
  spaceGrotesk: "Space Grotesk",
};

const layoutLabels: { id: ClockConfig["layout"]; name: string; hint: string }[] =
  [
    { id: "bold", name: "Hyper Bold", hint: "Vertical dual-stack digits" },
    { id: "edge", name: "Edge Horizon", hint: "Wide cinematic strip" },
    { id: "orbit", name: "Orbital Flow", hint: "Analog pulse with digital read" },
  ];

const backgroundModes: {
  id: ClockConfig["backgroundMode"];
  name: string;
  hint: string;
}[] = [
  { id: "gradient", name: "Gradient", hint: "Classic twin-tone fade" },
  { id: "solid", name: "Solid", hint: "Flat pro color wash" },
  { id: "glass", name: "Glassmorphism", hint: "Translucent glass blur" },
  { id: "neon", name: "Neon Field", hint: "Layered plasma glow" },
];

const accentStyles: { id: ClockConfig["accentStyle"]; name: string }[] = [
  { id: "pill", name: "Pulse Pill" },
  { id: "orb", name: "Aurora Orb" },
  { id: "none", name: "Ultra Minimal" },
];

export function CustomizationPanel({
  config,
  presets,
  onUpdate,
  onApplyPreset,
}: CustomizationPanelProps) {
  const miniPreviewStyle = useMemo(
    () => ({
      background: `linear-gradient(${config.gradientAngle}deg, ${config.gradientStart}, ${config.gradientEnd})`,
    }),
    [config.gradientAngle, config.gradientEnd, config.gradientStart],
  );

  const handleNumber = (
    key: keyof ClockConfig,
    value: number,
    options?: { min?: number; max?: number },
  ) => {
    const min = options?.min ?? 0;
    const max = options?.max ?? 1;
    const clamped = Math.min(max, Math.max(min, value));
    onUpdate({ [key]: clamped } as Partial<ClockConfig>);
  };

  return (
    <aside className="flex w-full flex-col gap-6 rounded-3xl bg-white/5 p-6 shadow-2xl shadow-black/30 ring-1 ring-white/10 backdrop-blur-lg">
      <section className="flex flex-col gap-4">
        <header className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Layout &amp; Presets
            </h2>
            <p className="text-xs text-white/60">
              Jumpstart creative directions with Oxygen-grade templates.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {presets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => onApplyPreset(preset.config)}
                className="group relative rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-left transition hover:border-white/25 hover:bg-white/10"
              >
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-white">
                    {preset.name}
                  </span>
                  <span className="text-[0.65rem] text-white/55">
                    {preset.description}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {layoutLabels.map((layoutOption) => {
            const active = config.layout === layoutOption.id;
            return (
              <button
                key={layoutOption.id}
                type="button"
                onClick={() => onUpdate({ layout: layoutOption.id })}
                className={cn(
                  "rounded-2xl border px-4 py-3 text-left transition",
                  active
                    ? "border-white/60 bg-white/15 shadow-[0_10px_30px_-12px_rgba(255,255,255,0.45)]"
                    : "border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10",
                )}
              >
                <div className="text-sm font-semibold text-white">
                  {layoutOption.name}
                </div>
                <div className="text-[0.7rem] text-white/55">
                  {layoutOption.hint}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
          <header>
            <h3 className="text-sm font-semibold text-white">Typography</h3>
            <p className="text-xs text-white/60">
              Tailor the type system to match your homescreen vibe.
            </p>
          </header>
          <label className="flex flex-col gap-2 text-xs text-white/70">
            Typeface
            <select
              value={config.fontFamily}
              onChange={(event) =>
                onUpdate({
                  fontFamily: event.target.value as ClockConfig["fontFamily"],
                })
              }
              className="rounded-lg border border-white/15 bg-black/20 px-3 py-2 text-white outline-none transition focus:border-white/40"
            >
              {Object.entries(fontLabels).map(([value, label]) => (
                <option value={value} key={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center justify-between text-xs text-white/70">
            Uppercase Accents
            <input
              type="checkbox"
              checked={config.uppercase}
              onChange={(event) => onUpdate({ uppercase: event.target.checked })}
              className="h-4 w-4 rounded border border-white/30 bg-black/20 accent-white"
            />
          </label>
          <div className="flex items-center gap-2">
            {(["left", "center", "right"] as const).map((side) => (
              <button
                key={side}
                type="button"
                onClick={() => onUpdate({ align: side })}
                className={cn(
                  "flex-1 rounded-lg border px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em]",
                  config.align === side
                    ? "border-white/60 bg-white/20 text-white"
                    : "border-white/10 bg-white/5 text-white/60 hover:border-white/25 hover:text-white",
                )}
              >
                {side}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
          <header>
            <h3 className="text-sm font-semibold text-white">Time Meta</h3>
            <p className="text-xs text-white/60">
              Fine tune the information density of your widget.
            </p>
          </header>
          <label className="flex items-center justify-between text-xs text-white/70">
            24h Format
            <input
              type="checkbox"
              checked={config.timeFormat === "24"}
              onChange={(event) =>
                onUpdate({ timeFormat: event.target.checked ? "24" : "12" })
              }
              className="h-4 w-4 rounded border border-white/30 bg-black/20 accent-white"
            />
          </label>
          <label className="flex items-center justify-between text-xs text-white/70">
            Show Seconds
            <input
              type="checkbox"
              checked={config.showSeconds}
              onChange={(event) => onUpdate({ showSeconds: event.target.checked })}
              className="h-4 w-4 rounded border border-white/30 bg-black/20 accent-white"
            />
          </label>
          <label className="flex items-center justify-between text-xs text-white/70">
            Show Date
            <input
              type="checkbox"
              checked={config.showDate}
              onChange={(event) => onUpdate({ showDate: event.target.checked })}
              className="h-4 w-4 rounded border border-white/30 bg-black/20 accent-white"
            />
          </label>
          <label className="flex items-center justify-between text-xs text-white/70">
            Show Weekday
            <input
              type="checkbox"
              checked={config.showDay}
              onChange={(event) => onUpdate({ showDay: event.target.checked })}
              className="h-4 w-4 rounded border border-white/30 bg-black/20 accent-white"
            />
          </label>
          <label className="flex items-center justify-between text-xs text-white/70">
            Show Timezone
            <input
              type="checkbox"
              checked={config.showTimezone}
              onChange={(event) =>
                onUpdate({ showTimezone: event.target.checked })
              }
              className="h-4 w-4 rounded border border-white/30 bg-black/20 accent-white"
            />
          </label>
        </div>
      </section>

      <section className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
        <header className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-white">Atmospherics</h3>
            <p className="text-xs text-white/60">
              Shape, depth and glow to mimic Oxygen OS aesthetics.
            </p>
          </div>
          <div
            className="h-12 w-20 rounded-xl border border-white/15 shadow-inner shadow-black/40"
            style={miniPreviewStyle}
          />
        </header>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          {backgroundModes.map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => onUpdate({ backgroundMode: mode.id })}
              className={cn(
                "rounded-xl border px-3 py-2 text-left text-xs transition",
                config.backgroundMode === mode.id
                  ? "border-white/60 bg-white/20 text-white"
                  : "border-white/10 bg-white/5 text-white/65 hover:border-white/30 hover:text-white",
              )}
            >
              <div className="font-semibold">{mode.name}</div>
              <div className="text-[0.65rem] text-white/55">{mode.hint}</div>
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-2 text-xs text-white/70">
            Accent Color
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={config.accentColor}
                onChange={(event) => onUpdate({ accentColor: event.target.value })}
                className="h-10 w-16 cursor-pointer rounded border border-white/20 bg-transparent"
              />
              <input
                type="color"
                value={config.accentSecondary}
                onChange={(event) =>
                  onUpdate({ accentSecondary: event.target.value })
                }
                className="h-10 w-16 cursor-pointer rounded border border-white/20 bg-transparent"
              />
            </div>
          </label>
          <label className="flex flex-col gap-2 text-xs text-white/70">
            Text Color
            <input
              type="color"
              value={config.textColor}
              onChange={(event) => onUpdate({ textColor: event.target.value })}
              className="h-10 w-16 cursor-pointer rounded border border-white/20 bg-transparent"
            />
          </label>
          {config.backgroundMode !== "gradient" && (
            <label className="flex flex-col gap-2 text-xs text-white/70">
              Background Color
              <input
                type="color"
                value={config.backgroundColor}
                onChange={(event) =>
                  onUpdate({ backgroundColor: event.target.value })
                }
                className="h-10 w-16 cursor-pointer rounded border border-white/20 bg-transparent"
              />
            </label>
          )}
        </div>
        {config.backgroundMode === "gradient" && (
          <div className="grid gap-3 md:grid-cols-3">
            <label className="flex flex-col gap-2 text-xs text-white/70">
              Gradient Start
              <input
                type="color"
                value={config.gradientStart}
                onChange={(event) =>
                  onUpdate({ gradientStart: event.target.value })
                }
                className="h-10 w-16 cursor-pointer rounded border border-white/20 bg-transparent"
              />
            </label>
            <label className="flex flex-col gap-2 text-xs text-white/70">
              Gradient End
              <input
                type="color"
                value={config.gradientEnd}
                onChange={(event) =>
                  onUpdate({ gradientEnd: event.target.value })
                }
                className="h-10 w-16 cursor-pointer rounded border border-white/20 bg-transparent"
              />
            </label>
            <label className="flex flex-col gap-2 text-xs text-white/70">
              Gradient Angle
              <input
                type="range"
                min={0}
                max={360}
                value={config.gradientAngle}
                onChange={(event) =>
                  handleNumber("gradientAngle", Number(event.target.value), {
                    min: 0,
                    max: 360,
                  })
                }
              />
              <span className="text-[0.65rem] text-white/55">
                {config.gradientAngle.toFixed(0)}°
              </span>
            </label>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <label className="flex flex-col gap-2 text-xs text-white/70">
            Widget Scale
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={config.widgetScale}
              onChange={(event) =>
                handleNumber("widgetScale", Number(event.target.value))
              }
            />
          </label>
          <label className="flex flex-col gap-2 text-xs text-white/70">
            Stack Spacing
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={config.spacing}
              onChange={(event) =>
                handleNumber("spacing", Number(event.target.value))
              }
            />
          </label>
          <label className="flex flex-col gap-2 text-xs text-white/70">
            Corner Radius
            <input
              type="range"
              min={0}
              max={100}
              value={config.borderRadius}
              onChange={(event) =>
                handleNumber("borderRadius", Number(event.target.value), {
                  min: 0,
                  max: 100,
                })
              }
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-4 lg:grid-cols-5">
          <label className="flex flex-col gap-2 text-xs text-white/70">
            Glow
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={config.glow}
              onChange={(event) => handleNumber("glow", Number(event.target.value))}
            />
          </label>
          <label className="flex flex-col gap-2 text-xs text-white/70">
            Blur / Glass
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={config.blur}
              onChange={(event) => handleNumber("blur", Number(event.target.value))}
            />
          </label>
          {config.backgroundMode === "glass" && (
            <label className="flex flex-col gap-2 text-xs text-white/70">
              Glass Opacity
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={config.glassOpacity}
                onChange={(event) =>
                  handleNumber("glassOpacity", Number(event.target.value))
                }
              />
            </label>
          )}
          <label className="flex flex-col gap-2 text-xs text-white/70">
            Texture
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={config.textureIntensity}
              onChange={(event) =>
                handleNumber("textureIntensity", Number(event.target.value))
              }
            />
          </label>
          <label className="flex flex-col gap-2 text-xs text-white/70">
            Shadow
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={config.shadowContrast}
              onChange={(event) =>
                handleNumber("shadowContrast", Number(event.target.value))
              }
            />
          </label>
        </div>

        <div className="flex flex-wrap gap-3">
          {accentStyles.map((style) => (
            <button
              key={style.id}
              type="button"
              onClick={() => onUpdate({ accentStyle: style.id })}
              className={cn(
                "rounded-xl border px-4 py-2 text-xs font-semibold tracking-[0.3em]",
                config.accentStyle === style.id
                  ? "border-white/60 bg-white/20 text-white"
                  : "border-white/10 bg-white/5 text-white/60 hover:border-white/25 hover:text-white",
              )}
            >
              {style.name.toUpperCase()}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-4">
        <header className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-white">Color DNA</h3>
            <p className="text-xs text-white/60">
              Snapshot the current palette for manual skinning.
            </p>
          </div>
          <div className="flex items-center gap-2 text-[0.65rem] text-white/60">
            <span
              className="inline-flex h-3 w-3 rounded-full"
              style={{ background: config.accentColor }}
            />
            <span
              className="inline-flex h-3 w-3 rounded-full"
              style={{ background: config.accentSecondary }}
            />
            <span
              className="inline-flex h-3 w-3 rounded-full"
              style={{ background: config.textColor }}
            />
          </div>
        </header>
        <div className="mt-3 grid grid-cols-1 gap-2 text-[0.65rem] text-white/65 md:grid-cols-2">
          <div className="rounded-lg border border-white/5 bg-black/20 px-3 py-2">
            ACCENT PRIMARY
            <span className="ml-2 font-mono text-white">{config.accentColor}</span>
          </div>
          <div className="rounded-lg border border-white/5 bg-black/20 px-3 py-2">
            ACCENT SECONDARY
            <span className="ml-2 font-mono text-white">
              {config.accentSecondary}
            </span>
          </div>
          <div className="rounded-lg border border-white/5 bg-black/20 px-3 py-2">
            TEXT
            <span className="ml-2 font-mono text-white">{config.textColor}</span>
          </div>
          <div className="rounded-lg border border-white/5 bg-black/20 px-3 py-2">
            BACKDROP
            <span className="ml-2 font-mono text-white">
              {config.backgroundMode === "gradient"
                ? `${config.gradientStart} → ${config.gradientEnd}`
                : config.backgroundColor}
            </span>
          </div>
        </div>
        <div className="mt-4 rounded-xl border border-white/10 bg-black/20 p-3 text-[0.65rem] text-white/60">
          <p>
            Glow Strength:{" "}
            <span className="text-white">{config.glow.toFixed(2)}</span>, Blur:{" "}
            <span className="text-white">{config.blur.toFixed(2)}</span>, Texture:{" "}
            <span className="text-white">{config.textureIntensity.toFixed(2)}</span>
          </p>
          <p>
            Layout:{" "}
            <span className="text-white uppercase tracking-[0.3em]">
              {config.layout}
            </span>{" "}
            · Typeface:{" "}
            <span className="text-white tracking-[0.2em]">
              {fontLabels[config.fontFamily]}
            </span>
          </p>
        </div>
      </section>
    </aside>
  );
}
