export const palettes = [
  { id: 'purple', name: 'Neon Purple + Cyan', swatches: ['#a855f7', '#2fd7ff'],
    shader: ['0.46, 0.12, 0.90', '0.16, 0.89, 1.0', '0.62, 0.36, 1.0', '0.88, 0.85, 1.0', '0.40, 0.10, 0.90'] },
  { id: 'blue', name: 'Royal Blue + Cyan', swatches: ['#356bff', '#2fd7ff'],
    shader: ['0.12, 0.30, 0.88', '0.16, 0.89, 1.0', '0.38, 0.60, 1.0', '0.75, 0.94, 1.0', '0.06, 0.32, 0.95'] },
  { id: 'gold', name: 'Black + Gold', swatches: ['#f5bf49', '#f4e0a2'],
    shader: ['0.72, 0.36, 0.07', '1.0, 0.76, 0.24', '1.0, 0.86, 0.52', '1.0, 0.96, 0.76', '0.62, 0.30, 0.05'] },
  { id: 'green', name: 'Neon Green + Teal', swatches: ['#a3ef52', '#2ce4ba'],
    shader: ['0.18, 0.52, 0.20', '0.45, 1.0, 0.37', '0.23, 0.85, 0.75', '0.86, 1.0, 0.77', '0.10, 0.48, 0.25'] },
] as const
export type Palette = typeof palettes[number]['id']
export type Mode = 'light' | 'dark'
