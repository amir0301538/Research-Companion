export const themes = [
  {
    "id": "glacier",
    "name": "Glacier",
    "description": "Ice shards and snowflakes",
    "rim": "#afccd2",
    "accent": "#397b91",
    "glow": "#bdf1ff",
    "deep": "#163f53"
  },
  {
    "id": "solar",
    "name": "Solar",
    "description": "Sun rays and golden sparks",
    "rim": "#dec095",
    "accent": "#af7436",
    "glow": "#ffe4a0",
    "deep": "#60301b"
  },
  {
    "id": "aurora",
    "name": "Aurora",
    "description": "Flowing light ribbons",
    "rim": "#a8d7c8",
    "accent": "#3c9780",
    "glow": "#a9f5d4",
    "deep": "#174b50"
  },
  {
    "id": "midnight",
    "name": "Midnight",
    "description": "Moon and orbiting stars",
    "rim": "#64749d",
    "accent": "#5b6eae",
    "glow": "#ccd7ff",
    "deep": "#131b39"
  },
  {
    "id": "amethyst",
    "name": "Amethyst",
    "description": "Purple crystal fragments",
    "rim": "#cdb7e5",
    "accent": "#8960b7",
    "glow": "#ecd0ff",
    "deep": "#422660"
  },
  {
    "id": "emerald",
    "name": "Emerald",
    "description": "Floating leaves and vines",
    "rim": "#b8d4b6",
    "accent": "#4e965d",
    "glow": "#c6efaa",
    "deep": "#22492f"
  }
];
export const normalizeTheme = value => themes.some(t => t.id === value) ? value : 'glacier';
export const nextTheme = value => themes[(themes.findIndex(t => t.id === normalizeTheme(value))+1)%themes.length].id;
export const themeAssets = value => { const theme = normalizeTheme(value); const suffix = theme === 'glacier' ? '' : '-'+theme; return {theme, solar:theme==='solar', brandSrc:`/landing/crystal-brand${suffix}.svg`, iconSrc:`/landing/crystal-icon${suffix}.svg`, authArtSrc:`/landing/step-3-${theme}.svg`}; };
