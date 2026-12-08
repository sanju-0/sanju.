import { Injectable, signal } from '@angular/core';

export interface Shade { name: string; a: string; a2: string; bg1: string; bg2: string; bg3: string; }

export const SHADES: Shade[] = [
  { name: 'aloe',     a: '#3fcf9f', a2: '#5aa9e6', bg1: '#dff7ec', bg2: '#fff6ea', bg3: '#dcecfb' },
  { name: 'lavender', a: '#a07cf2', a2: '#6fb3f2', bg1: '#eadcff', bg2: '#fdf1fb', bg3: '#d9e8ff' },
  { name: 'peach',    a: '#f58f6a', a2: '#f2c94c', bg1: '#ffe3d3', bg2: '#fff7e6', bg3: '#ffe8ef' },
  { name: 'lemon',    a: '#e4c52f', a2: '#8fd96a', bg1: '#fff7bf', bg2: '#f4ffe3', bg3: '#e3fff2' },
  { name: 'aqua',     a: '#22b8cf', a2: '#4c7df0', bg1: '#d3f5fb', bg2: '#eef7ff', bg3: '#e0e6ff' },
];

@Injectable({ providedIn: 'root' })
export class ThemeService {
  current = signal<Shade>(SHADES[0]);
  neon = signal(false);

  set(s: Shade) {
    this.current.set(s);
    const r = document.documentElement.style;
    r.setProperty('--a', s.a); r.setProperty('--a2', s.a2);
    r.setProperty('--bg1', s.bg1); r.setProperty('--bg2', s.bg2); r.setProperty('--bg3', s.bg3);
  }
  toggleNeon() {
    this.neon.update(v => !v);
    document.documentElement.classList.toggle('neon', this.neon());
  }
}
