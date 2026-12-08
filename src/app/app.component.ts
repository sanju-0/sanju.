import { Component, Directive, ElementRef, HostListener, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { ThemeService, SHADES } from './theme.service';
import { EffectsComponent } from './effects.component';

/** Adds .in when an element scrolls into view (used for fade-up + ring animations). */
@Directive({ selector: '[reveal]', standalone: true })
export class RevealDirective implements OnInit, OnDestroy {
  private el = inject(ElementRef<HTMLElement>);
  private io?: IntersectionObserver;
  ngOnInit() {
    const n = this.el.nativeElement as HTMLElement;
    n.classList.add('rv');
    this.io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { n.classList.add('in'); this.io?.disconnect(); } }, { threshold: 0.15 });
    this.io.observe(n);
  }
  ngOnDestroy() { this.io?.disconnect(); }
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EffectsComponent, RevealDirective],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit, OnDestroy {
  theme = inject(ThemeService);
  shades = SHADES;
  time = signal(''); typed = signal(''); cycleX = signal(0); toast = signal('');
  menu = signal(false); open = signal(false); msg = signal(''); pos = signal(50);
  status = 'building with care';

  private timers: number[] = [];
  private phrases = ['solving one more LeetCode problem', 'tuning a slow SQL query', 'building FlowBill & JobHunt', 'volunteering with Prabhav'];
  private pi = 0; private ci = 0; private del = false; private keys: string[] = []; private mi = 0; private capTimer = 0;
  private code = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];

  messages = ['Let’s drink coffee ☕', 'Keep an eye on your skin and your code 👀', 'Hydrate first, then deploy 💧', 'Ship it, then SPF it ☀️', 'Merge conflicts fade, glow stays ✨', 'Take a break, the bugs can wait 🌿'];

  navs = ['work', 'skills', 'study', 'projects', 'contact'];

  tracks = [
    { icon: '⚙️', title: 'Backend', desc: 'Secure, fast services with clean layered architecture.', tags: ['Java', 'Spring Boot', 'Microservices', 'JWT', 'Hibernate/JPA', 'Node.js'] },
    { icon: '🎨', title: 'Frontend', desc: 'Dashboards and interfaces that feel as good as they work.', tags: ['Angular', 'React', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind'] },
    { icon: '🧠', title: 'Coding & DSA', desc: 'C++ is my main problem-solving language. 500+ problems across DP, graphs and trees.', tags: ['C++', 'DSA', 'Dynamic Programming', 'Graphs', 'LeetCode Top 1000'] },
    { icon: '🏗️', title: 'System Design', desc: 'Thinking in services, APIs and trade-offs before writing code.', tags: ['Distributed Systems', 'REST Architecture', 'Design Patterns', 'SOLID', 'CI/CD'] },
    { icon: '🗄️', title: 'Data & Cloud', desc: 'Fast queries, tidy schemas and pipelines that ship on their own.', tags: ['MySQL', 'PostgreSQL', 'Query Tuning', 'Indexing', 'Azure', 'Docker'] },
    { icon: '🛡️', title: 'Testing & Security', desc: 'Code that is tested, locked down and safe to release.', tags: ['JUnit', 'Mockito', 'Postman', 'Spring Security', 'RBAC', 'OWASP'] },
  ];

  stats = [
    { v: 75, num: '+25%', label: 'Hydration', note: 'faster API responses (240ms → 180ms)' },
    { v: 70, num: '−30%', label: 'Clarity', note: 'fewer repeat production defects' },
    { v: 67, num: '6 → 2', label: 'Glow', note: 'manual steps per release' },
    { v: 90, num: '500+', label: 'Resilience', note: 'LeetCode problems solved' },
    { v: 80, num: '5 + 3', label: 'Build', note: 'Spring Boot microservices + Angular apps shipped' },
    { v: 85, num: '10–15', label: 'Repair', note: 'production & UAT bugs fixed every sprint' },
  ];
  skills = ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'C++', 'Data Structures & Algorithms', 'System Design', 'REST APIs', 'Microservices', 'React', 'SQL', 'Spring Security & JWT', 'Hibernate/JPA', 'PostgreSQL', 'MySQL', 'Node.js', 'Azure DevOps', 'Docker', 'HTML & CSS', 'Tailwind', 'JUnit & Mockito', 'Python'];
  free = ['spaghetti code', 'magic numbers', '500 errors', 'manual deployments'];

  work = [
    { role: 'Software Engineer · Infosys', meta: 'Bengaluru · Jul 2024 – now', tags: ['Java', 'Spring Boot', 'Angular', 'JWT', 'Azure DevOps', 'SQL'],
      points: ['Shipped 5 Spring Boot microservices and 3 Angular apps that keep internal teams moving.', 'Locked services down with JWT, role-based access and OWASP-aware validation.', 'Fixed 10–15 production and UAT bugs every sprint and cut repeat defects by about 30%.', 'Cut a release from 6 manual steps to 2 with Azure DevOps pipelines.'] },
    { role: 'Software Engineer Intern · Infosys', meta: 'Mar – Jun 2024', tags: ['Angular', 'REST APIs'],
      points: ['Replaced spreadsheet reporting with 3 live Angular dashboards, saving about 25% of weekly reporting effort.'] },
    { role: 'Community & Events · UAceIt', meta: '2021 – 2023', tags: ['Community', 'Events'],
      points: ['Ran community and events for an ed-tech platform and learned how to get people talking.'] },
    { role: 'Volunteer · Prabhav NGO', meta: 'Web & social work', tags: ['HTML', 'CSS', 'Wix'],
      points: ['Build website sections and lend a hand on social initiatives.'] },
  ];
  study = [
    { title: 'B.Tech, Electronics & Communication', meta: 'IGDTUW · 2020 – 2024', desc: 'Started with circuits, ended up in code. Final-year research taught models to spot network intrusions, with 90% accuracy on 50K+ records.' },
    { title: 'Infosys Certified Spring Boot Developer', meta: 'Certification', desc: 'Proof that the backend habits are official.' },
  ];
  wins = ['Top 1000 of 400K+ · LeetCode contests', 'Top 50 · Flipkart GirlWanna Code', 'Rank 80 · All India Women Coding Contest', 'Global Finalist · Google Developer Hackathon'];
  projects = [
    { tag: 'Full-stack', title: 'FlowBill', sku: 'INVOICE SERUM · 10 REST endpoints', desc: 'Invoice and payment tracker for freelancers. An LLM writes polite, firm or final-notice reminders, and a daily scan catches overdue invoices.', use: 'Apply to every unpaid invoice. Repeat daily.', tech: ['Spring Boot', 'Angular', 'PostgreSQL', 'Groq AI'], url: 'https://github.com/sanju-0/flowbill' },
    { tag: 'Full-stack', title: 'JobHunt', sku: 'CAREER TONER · 15 secured endpoints', desc: 'Job search tracker. Move each application through Applied, Interview, Offer or Rejected, with its full status history.', use: 'Use after every application to keep your search clear.', tech: ['Spring Boot', 'JWT', 'Angular', 'MySQL'], url: 'https://github.com/sanju-0/job-hunt-copilot' },
    { tag: 'Research', title: 'Intrusion Detection', sku: 'NETWORK SHIELD · 90% accuracy', desc: 'Logistic Regression, SVM and Random Forest models trained on 50K+ network records to flag attacks.', use: 'Run on traffic logs before things go red.', tech: ['Python', 'ML', 'Cybersecurity'], url: '' },
  ];
  links = [
    { label: 'Email', url: 'mailto:anutanwer12@gmail.com' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/sanju001' },
    { label: 'GitHub', url: 'https://github.com/sanju-0' },
    { label: 'LeetCode', url: 'https://leetcode.com/u/Sanju_12/' },
    { label: 'X / Twitter', url: 'https://x.com/Sanju_120' },
  ];

  ngOnInit() {
    const tick = () => this.time.set(new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' }).toUpperCase());
    tick(); this.timers.push(window.setInterval(tick, 30000));
    this.timers.push(window.setInterval(() => this.type(), 80));
    this.onScroll();
  }
  ngOnDestroy() { this.timers.forEach(clearInterval); clearTimeout(this.capTimer); }

  private type() {
    const full = this.phrases[this.pi];
    this.ci += this.del ? -1 : 1;
    this.typed.set(full.slice(0, Math.max(0, this.ci)));
    if (!this.del && this.ci === full.length) { this.del = true; this.ci += 14; }
    else if (this.del && this.ci <= 0) { this.del = false; this.ci = 0; this.pi = (this.pi + 1) % this.phrases.length; }
  }

  @HostListener('window:scroll')
  onScroll() { const h = document.documentElement.scrollHeight - innerHeight; this.cycleX.set((h > 0 ? scrollY / h : 0) * (innerWidth - 50)); }

  @HostListener('window:keydown', ['$event'])
  onKey(e: KeyboardEvent) {
    if (e.key === 'Escape') this.menu.set(false);
    this.keys = [...this.keys, e.key].slice(-10);
    if (this.keys.join() === this.code.join()) {
      this.theme.toggleNeon();
      this.toast.set(this.theme.neon() ? 'secret PM routine unlocked ✨ enter the code again to exit' : 'back to AM routine');
      setTimeout(() => this.toast.set(''), 3000);
    }
  }

  popBottle() {
    clearTimeout(this.capTimer);
    this.msg.set(this.messages[this.mi++ % this.messages.length]);
    this.open.set(true);
    this.capTimer = window.setTimeout(() => this.open.set(false), 3000);
  }
  nextShade() { const i = SHADES.findIndex(s => s.name === this.theme.current().name); this.theme.set(SHADES[(i + 1) % SHADES.length]); }
}
