import { Component, HostListener, OnDestroy, OnInit, signal } from '@angular/core';

interface Bit { id: number; e: string; x: number; y: number; d: number; s: number; }
interface Spark { id: number; x: number; y: number; }

/** Cursor glow + sparkle trail + floating skincare/tech icons (all behind the content). */
@Component({
  selector: 'app-effects',
  standalone: true,
  template: `
    <div class="glow" [style.left.px]="mx()" [style.top.px]="my()"></div>
    @for (b of bits; track b.id) {
      <span class="bit" [style.left.%]="b.x" [style.top.%]="b.y" [style.animation-duration.s]="b.d" [style.font-size.px]="b.s">{{ b.e }}</span>
    }
    @for (s of sparks(); track s.id) {
      <i class="spark" [style.left.px]="s.x" [style.top.px]="s.y">✦</i>
    }`,
  styles: [`
    :host { position: fixed; inset: 0; pointer-events: none; z-index: 1; overflow: hidden; }
    .glow { position: absolute; width: 460px; height: 460px; margin: -230px 0 0 -230px; border-radius: 50%;
      background: radial-gradient(circle, color-mix(in srgb, var(--a) 40%, transparent), transparent 65%);
      filter: blur(30px); transition: left .25s ease-out, top .25s ease-out; }
    .bit { position: absolute; opacity: .55; animation: drift linear infinite; filter: drop-shadow(0 4px 8px rgba(0,0,0,.12)); }
    @keyframes drift { 0%,100% { transform: translate(0,0) rotate(0deg); } 50% { transform: translate(24px,-46px) rotate(25deg); } }
    .spark { position: absolute; color: var(--a); font-style: normal; font-size: 14px; animation: pop .8s forwards; }
    @keyframes pop { to { opacity: 0; transform: translateY(-20px) scale(.2) rotate(120deg); } }
  `],
})
export class EffectsComponent implements OnInit, OnDestroy {
  mx = signal(-500); my = signal(-500);
  sparks = signal<Spark[]>([]);
  bits: Bit[] = [];
  private n = 0; private last = 0;

  ngOnInit() {
    const icons = ['🧴', '🧪', '💧', '🌿', '✨', '💻', '⚙️', '🫧', '🧬'];
    this.bits = Array.from({ length: 16 }, (_, i) => ({
      id: i, e: icons[i % icons.length], x: Math.random() * 96, y: Math.random() * 92,
      d: 5 + Math.random() * 6, s: 16 + Math.random() * 18,
    }));
  }
  ngOnDestroy() { /* no timers kept */ }

  @HostListener('window:mousemove', ['$event'])
  move(e: MouseEvent) {
    this.mx.set(e.clientX); this.my.set(e.clientY);
    const now = performance.now();
    if (now - this.last < 45) return;
    this.last = now;
    const s = { id: this.n++, x: e.clientX + (Math.random() * 14 - 7), y: e.clientY + (Math.random() * 14 - 7) };
    this.sparks.update(a => [...a.slice(-18), s]);
    setTimeout(() => this.sparks.update(a => a.filter(x => x.id !== s.id)), 800);
  }
}
