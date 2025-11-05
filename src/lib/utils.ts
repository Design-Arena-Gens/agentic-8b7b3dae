export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function hexToRgba(hex: string, alpha = 1) {
  const normalized = hex.replace("#", "");

  if (normalized.length !== 6 && normalized.length !== 3) {
    return `rgba(255, 255, 255, ${alpha})`;
  }

  const expanded =
    normalized.length === 3
      ? normalized
          .split("")
          .map((char) => `${char}${char}`)
          .join("")
      : normalized;

  const r = parseInt(expanded.slice(0, 2), 16);
  const g = parseInt(expanded.slice(2, 4), 16);
  const b = parseInt(expanded.slice(4, 6), 16);

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function lerp(value: number, min: number, max: number) {
  return min + (max - min) * value;
}
