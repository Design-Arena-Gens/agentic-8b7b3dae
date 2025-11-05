"use client";

import { useEffect, useMemo, useState } from "react";
import type { ClockConfig } from "@/types/clock";
import { cn, hexToRgba, lerp } from "@/lib/utils";

const fontMap: Record<ClockConfig["fontFamily"], string> = {
  geist: "var(--font-geist-sans), system-ui, sans-serif",
  teko: "var(--font-teko), var(--font-geist-sans), sans-serif",
  rajdhani: "var(--font-rajdhani), var(--font-geist-sans), sans-serif",
  orbitron: "var(--font-orbitron), var(--font-geist-sans), sans-serif",
  spaceGrotesk:
    "var(--font-space-grotesk), var(--font-geist-sans), sans-serif",
};

const layoutTitle: Record<ClockConfig["layout"], string> = {
  bold: "Hyper Bold",
  edge: "Edge Horizon",
  orbit: "Orbital Flow",
};

function getTimeParts(
  date: Date,
  format: ClockConfig["timeFormat"],
  includeSeconds: boolean,
) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: includeSeconds ? "2-digit" : undefined,
    hour12: format === "12",
  });

  const parts = formatter.formatToParts(date);

  return {
    hour: parts.find((part) => part.type === "hour")?.value ?? "",
    minute: parts.find((part) => part.type === "minute")?.value ?? "",
    second: parts.find((part) => part.type === "second")?.value ?? "",
    meridiem: parts.find((part) => part.type === "dayPeriod")?.value ?? "",
  };
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "2-digit",
});

const weekdayFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
});

const fullDateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
});

interface ClockPreviewProps {
  config: ClockConfig;
}

export function ClockPreview({ config }: ClockPreviewProps) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(
      () => {
        setNow(new Date());
      },
      config.showSeconds ? 1000 : 30_000,
    );

    return () => window.clearInterval(interval);
  }, [config.showSeconds]);

  const parts = useMemo(
    () => getTimeParts(now, config.timeFormat, config.showSeconds),
    [now, config.timeFormat, config.showSeconds],
  );

  const dayString = useMemo(() => weekdayFormatter.format(now), [now]);
  const shortDate = useMemo(() => dateFormatter.format(now), [now]);
  const fullDate = useMemo(() => fullDateFormatter.format(now), [now]);
  const timezone = useMemo(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone.replace("_", " "),
    [],
  );

  const widgetWidth = Math.round(lerp(config.widgetScale, 320, 560));
  const widgetPadding = lerp(config.spacing, 18, 38);
  const borderRadius = Math.round(lerp(config.borderRadius / 100, 16, 44));
  const glowStrength = lerp(config.glow, 0, 85);
  const glassBlur = lerp(config.blur, 0, 28);
  const glassOpacity = lerp(config.glassOpacity, 0.1, 0.55);
  const shadowSoftness = lerp(config.shadowContrast, 18, 62);

  const backgroundLayer =
    config.backgroundMode === "gradient"
      ? `linear-gradient(${config.gradientAngle}deg, ${config.gradientStart}, ${config.gradientEnd})`
      : config.backgroundMode === "solid"
        ? config.backgroundColor
        : config.backgroundMode === "neon"
          ? `radial-gradient(circle at 20% 20%, ${hexToRgba(
              config.accentSecondary,
              0.32,
            )}, transparent 55%), linear-gradient(${config.gradientAngle}deg, ${hexToRgba(
              config.backgroundColor,
              0.8,
            )}, ${hexToRgba(config.gradientEnd, 0.88)})`
          : hexToRgba(config.backgroundColor, glassOpacity);

  const accentGlow = config.glow
    ? `0 0 ${Math.round(glowStrength)}px ${Math.round(
        glowStrength * 0.45,
      )}px ${hexToRgba(config.accentColor, 0.36)}`
    : undefined;

  const noiseOpacity = lerp(config.textureIntensity, 0.08, 0.34);

  const alignClass =
    config.align === "left"
      ? "items-start text-left"
      : config.align === "right"
        ? "items-end text-right"
        : "items-center text-center";

  const accentLabel = config.uppercase
    ? layoutTitle[config.layout].toUpperCase()
    : layoutTitle[config.layout];

  const accentBadge =
    config.accentStyle === "none" ? null : (
      <span
        className={cn(
          "inline-flex items-center gap-2 text-[0.65rem] font-medium tracking-[0.32em]",
          config.accentStyle === "pill"
            ? "rounded-full px-4 py-1"
            : "rounded-full px-3 py-1",
        )}
        style={{
          color: config.textColor,
          background:
            config.accentStyle === "pill"
              ? `linear-gradient(120deg, ${hexToRgba(config.accentColor, 0.3)}, ${hexToRgba(config.accentSecondary, 0.3)})`
              : hexToRgba(config.accentColor, 0.18),
          border: `1px solid ${hexToRgba(config.accentColor, 0.35)}`,
          textTransform: config.uppercase ? "uppercase" : "none",
          letterSpacing: config.uppercase ? "0.45em" : "0.15em",
        }}
      >
        {accentLabel}
      </span>
    );

  const renderBoldLayout = () => {
    const [hourLeft, hourRight] = parts.hour.padStart(2, "0").split("");
    const [minuteLeft, minuteRight] = parts.minute.padStart(2, "0").split("");

    return (
      <div
        className={cn(
          "relative grid w-full grid-cols-1 gap-3",
          alignClass,
          "md:grid-cols-[minmax(0,1fr)]",
        )}
        style={{
          fontFamily: fontMap[config.fontFamily],
        }}
      >
        <div className="flex w-full items-center justify-between gap-4">
          <div className="grid grid-cols-2 gap-2 text-[5.25rem] leading-none tracking-tight sm:text-[6rem]">
            <span
              className="col-span-1"
              style={{ color: config.textColor }}
            >
              {hourLeft}
            </span>
            <span
              className="col-span-1"
              style={{ color: config.textColor }}
            >
              {hourRight}
            </span>
          </div>
          <div className="flex flex-col items-center justify-center gap-2">
            <span
              className="text-4xl font-medium sm:text-5xl"
              style={{ color: config.textColor }}
            >
              {minuteLeft}
              {minuteRight}
            </span>
            {config.timeFormat === "12" && (
              <span
                className="rounded-full px-3 py-1 text-xs font-medium tracking-[0.25em]"
                style={{
                  background: hexToRgba(config.accentColor, 0.16),
                  color: config.textColor,
                  border: `1px solid ${hexToRgba(config.accentColor, 0.4)}`,
                }}
              >
                {config.uppercase ? parts.meridiem.toUpperCase() : parts.meridiem}
              </span>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-2 text-sm text-slate-200/90">
          <div
            className="flex flex-wrap items-center gap-2 text-xs tracking-[0.34em]"
            style={{
              textTransform: config.uppercase ? "uppercase" : "none",
              color: hexToRgba(config.textColor, 0.88),
            }}
          >
            {config.showDay && (
              <span className="rounded-full border border-white/10 px-3 py-1">
                {config.uppercase ? dayString.toUpperCase() : dayString}
              </span>
            )}
            {config.showDate && (
              <span className="rounded-full border border-white/10 px-3 py-1">
                {config.uppercase ? shortDate.toUpperCase() : shortDate}
              </span>
            )}
            {config.showTimezone && (
              <span className="rounded-full border border-white/10 px-3 py-1">
                {config.uppercase ? timezone.toUpperCase() : timezone}
              </span>
            )}
          </div>
          <div
            className="text-sm opacity-80"
            style={{
              textTransform: config.uppercase ? "uppercase" : "none",
            }}
          >
            {fullDate}
          </div>
        </div>
      </div>
    );
  };

  const renderEdgeLayout = () => {
    return (
      <div
        className={cn(
          "flex w-full flex-col gap-6",
          alignClass,
        )}
        style={{ fontFamily: fontMap[config.fontFamily] }}
      >
        <div className="flex w-full flex-wrap items-end justify-between gap-4">
          <div className="flex items-end gap-4">
            <span
              className="text-[4.5rem] font-semibold leading-none sm:text-[5rem]"
              style={{ color: config.textColor }}
            >
              {`${parts.hour}:${parts.minute}`}
            </span>
            {config.showSeconds && (
              <span
                className="mb-2 text-2xl font-medium text-white/80"
                style={{ color: hexToRgba(config.accentSecondary, 0.8) }}
              >
                {parts.second}
              </span>
            )}
          </div>
          {config.timeFormat === "12" && (
            <span
              className="rounded-full px-4 py-1 text-xs font-medium tracking-[0.4em]"
              style={{
                background: hexToRgba(config.accentSecondary, 0.18),
                color: config.textColor,
              }}
            >
              {config.uppercase ? parts.meridiem.toUpperCase() : parts.meridiem}
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm text-white/80">
          {config.showDate && (
            <div
              className="rounded-lg border border-white/10 px-3 py-2"
              style={{
                backdropFilter: "blur(12px)",
                background: hexToRgba(config.accentColor, 0.1),
              }}
            >
              {config.uppercase ? fullDate.toUpperCase() : fullDate}
            </div>
          )}
          {config.showTimezone && (
            <div
              className="rounded-lg border border-white/10 px-3 py-2"
              style={{
                backdropFilter: "blur(12px)",
                background: hexToRgba(config.accentSecondary, 0.09),
                textTransform: config.uppercase ? "uppercase" : "none",
              }}
            >
              {timezone}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderOrbitLayout = () => {
    const seconds = now.getSeconds();
    const minutes = now.getMinutes();
    const hours = now.getHours();

    const secondDeg = seconds * 6;
    const minuteDeg = minutes * 6 + seconds * 0.1;
    const hourDeg = (hours % 12) * 30 + minutes * 0.5;

    return (
      <div
        className={cn(
          "flex w-full flex-wrap items-center justify-between gap-6",
          config.align === "center"
            ? "text-center"
            : config.align === "right"
              ? "text-right"
              : "text-left",
        )}
        style={{ fontFamily: fontMap[config.fontFamily] }}
      >
        <div className="relative flex h-40 w-40 flex-none items-center justify-center">
          <div
            className="absolute inset-0 rounded-full border border-white/10"
            style={{
              background: `radial-gradient(circle at 50% 50%, ${hexToRgba(
                config.accentColor,
                0.25,
              )}, transparent 65%)`,
              boxShadow: `inset 0 0 40px ${hexToRgba(config.accentColor, 0.25)}`,
            }}
          />
          <div
            className="absolute inset-[18%] rounded-full border border-white/10"
            style={{
              boxShadow: `inset 0 0 30px ${hexToRgba(config.accentSecondary, 0.3)}`,
              opacity: 0.8,
            }}
          />
          <div
            className="absolute left-1/2 top-1/2 h-[42%] w-[2px] origin-bottom rounded-full bg-white"
            style={{
              transform: `translate(-50%, -100%) rotate(${hourDeg}deg)`,
              background: `linear-gradient(${config.gradientAngle}deg, ${config.accentColor}, ${config.accentSecondary})`,
            }}
          />
          <div
            className="absolute left-1/2 top-1/2 h-[55%] w-[2px] origin-bottom rounded-full bg-white"
            style={{
              transform: `translate(-50%, -100%) rotate(${minuteDeg}deg)`,
              background: hexToRgba(config.accentSecondary, 0.95),
            }}
          />
          {config.showSeconds && (
            <div
              className="absolute left-1/2 top-1/2 h-[65%] w-px origin-bottom bg-white"
              style={{
                transform: `translate(-50%, -100%) rotate(${secondDeg}deg)`,
                background: hexToRgba(config.accentColor, 0.9),
                boxShadow: `0 0 12px ${hexToRgba(config.accentColor, 0.7)}`,
              }}
            />
          )}
          <div
            className="absolute h-3 w-3 rounded-full"
            style={{
              background: `linear-gradient(135deg, ${config.accentColor}, ${config.accentSecondary})`,
              boxShadow: `0 0 18px ${hexToRgba(config.accentColor, 0.65)}`,
            }}
          />
        </div>
        <div className="flex flex-1 flex-col gap-4">
          <div
            className={cn("flex flex-col gap-1", alignClass)}
            style={{ color: config.textColor }}
          >
            <span className="text-xs font-medium tracking-[0.45em]">
              {config.uppercase ? timezone.toUpperCase() : timezone}
            </span>
            <span className="text-[3.25rem] font-semibold tracking-tight sm:text-[3.75rem]">
              {`${parts.hour}:${parts.minute}`}
            </span>
            {config.showDate && (
              <span className="text-sm opacity-80">
                {config.uppercase ? fullDate.toUpperCase() : fullDate}
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2"
              style={{
                background: hexToRgba(config.accentColor, 0.12),
              }}
            >
              <div
                className="h-2 w-2 rounded-full"
                style={{
                  background: `linear-gradient(135deg, ${config.accentColor}, ${config.accentSecondary})`,
                  boxShadow: `0 0 12px ${hexToRgba(config.accentColor, 0.75)}`,
                }}
              />
              <span>{config.uppercase ? accentLabel : layoutTitle.orbit}</span>
            </div>
            {config.showSeconds && (
              <span
                className="rounded-full border border-white/15 px-3 py-2"
                style={{
                  background: hexToRgba(config.accentSecondary, 0.12),
                  letterSpacing: "0.35em",
                }}
              >
                {parts.second}
              </span>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="relative flex w-full justify-center">
      <div
        className="relative flex flex-col overflow-hidden"
        style={{
          width: widgetWidth,
          padding: `${Math.round(widgetPadding)}px`,
          borderRadius,
          background: backgroundLayer,
          boxShadow: [
            `0 22px ${shadowSoftness}px -14px ${hexToRgba(config.backgroundMode === "solid" ? config.accentColor : config.gradientEnd, 0.35)}`,
            accentGlow,
          ]
            .filter(Boolean)
            .join(", "),
          position: "relative",
          isolation: "isolate",
        }}
      >
        {config.backgroundMode === "glass" && (
          <div
            className="absolute inset-0"
            style={{
              backdropFilter: `blur(${Math.round(glassBlur)}px)`,
              background: `linear-gradient(130deg, ${hexToRgba(
                config.accentColor,
                glassOpacity,
              )}, ${hexToRgba(config.accentSecondary, glassOpacity * 0.7)})`,
              opacity: 0.65,
              zIndex: 0,
            }}
          />
        )}
        <div
          className="pointer-events-none absolute inset-0 opacity-30 mix-blend-screen"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 4px)",
            opacity: noiseOpacity,
            zIndex: 0,
          }}
        />
        <div className="relative z-10 flex flex-col gap-5">
          {accentBadge}
          {config.layout === "bold"
            ? renderBoldLayout()
            : config.layout === "edge"
              ? renderEdgeLayout()
              : renderOrbitLayout()}
        </div>
      </div>
    </section>
  );
}
