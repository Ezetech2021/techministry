// Church site themes. Each is a set of design tokens applied as CSS variables.
export const themes = {
  evergreen: { name: "Evergreen", primary: "#1f4e5f", accent: "#f2c14e", bg: "#f7f3ea", ink: "#1d2422", head: "Georgia, 'Times New Roman', serif", radius: "14px" },
  sunrise: { name: "Sunrise", primary: "#33658a", accent: "#f6ae2d", bg: "#ffffff", ink: "#1b2630", head: "system-ui, -apple-system, 'Segoe UI', sans-serif", radius: "6px" },
  harvest: { name: "Harvest", primary: "#7a3b2e", accent: "#e9c46a", bg: "#fff8ee", ink: "#2a1d18", head: "'Palatino Linotype', Palatino, Georgia, serif", radius: "18px" },
  midnight: { name: "Midnight", primary: "#22223b", accent: "#c9ada7", bg: "#f2e9e4", ink: "#1a1a2e", head: "system-ui, -apple-system, 'Segoe UI', sans-serif", radius: "10px" },
  meadow: { name: "Meadow", primary: "#386641", accent: "#bc4749", bg: "#f6f3e6", ink: "#1f2a1f", head: "Georgia, serif", radius: "999px" },
} as const;

export type ThemeId = keyof typeof themes;
export const themeIds = Object.keys(themes) as ThemeId[];
export const getTheme = (id: string) => themes[(id in themes ? id : "evergreen") as ThemeId];

export function themeStyle(id: string): Record<string, string> {
  const t = getTheme(id);
  return {
    "--c-primary": t.primary,
    "--c-accent": t.accent,
    "--c-bg": t.bg,
    "--c-ink": t.ink,
    "--c-head": t.head,
    "--c-radius": t.radius,
  };
}
