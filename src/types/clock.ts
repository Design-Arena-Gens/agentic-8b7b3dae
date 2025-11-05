export type ClockLayout = "bold" | "edge" | "orbit";

export type BackgroundMode = "gradient" | "solid" | "glass" | "neon";

export type FontFamilyOption =
  | "geist"
  | "teko"
  | "rajdhani"
  | "orbitron"
  | "spaceGrotesk";

export type AccentStyle = "none" | "pill" | "orb";

export interface ClockConfig {
  layout: ClockLayout;
  fontFamily: FontFamilyOption;
  accentColor: string;
  accentSecondary: string;
  textColor: string;
  timeFormat: "12" | "24";
  showSeconds: boolean;
  showDate: boolean;
  showDay: boolean;
  showTimezone: boolean;
  uppercase: boolean;
  align: "left" | "center" | "right";
  spacing: number;
  borderRadius: number;
  glow: number;
  blur: number;
  backgroundMode: BackgroundMode;
  gradientStart: string;
  gradientEnd: string;
  gradientAngle: number;
  backgroundColor: string;
  textureIntensity: number;
  accentStyle: AccentStyle;
  glassOpacity: number;
  shadowContrast: number;
  widgetScale: number;
}

export interface ClockPreset {
  id: string;
  name: string;
  description: string;
  config: ClockConfig;
}
