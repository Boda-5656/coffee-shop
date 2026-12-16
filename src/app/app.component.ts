import { animate, query, sequence, style, transition, trigger } from '@angular/animations';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { LanguageService } from './core/services/language.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css',
  animations: [
    trigger('routeAnimation', [
      transition('* <=> *', [
        query(':enter, :leave', style({
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          backfaceVisibility: 'hidden'
        }), { optional: true }),
        sequence([
          query(':leave', [
            animate('350ms ease', style({
              opacity: 0,
              transform: 'rotateY(-90deg) translateZ(60px)'
            }))
          ], { optional: true }),
          query(':enter', [
            style({ opacity: 0, transform: 'rotateY(90deg) translateZ(60px)' }),
            animate('450ms ease', style({ opacity: 1, transform: 'rotateY(0deg) translateZ(0px)' }))
          ], { optional: true })
        ])
      ])
    ])
  ]
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'coffee';
  private canvas?: HTMLCanvasElement;
  private context?: CanvasRenderingContext2D;
  private animationId = 0;
  private particles: Array<{ x: number; y: number; vx: number; vy: number; size: number; opacity: number; hue: number }> = [];
  private width = 0;
  private height = 0;
  private routeSubscription?: Subscription;
  private languageSubscription?: Subscription;

  ngOnInit(): void {
    this.initializeGlobalAtmosphere();
    this.isLoginPage = this.router.url === '/login' || this.router.url === '/';
    this.updateDocumentDirection();
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animationId);
    window.removeEventListener('resize', this.resizeAtmosphere);
    this.routeSubscription?.unsubscribe();
    this.languageSubscription?.unsubscribe();
  }

  private initializeGlobalAtmosphere(): void {
    this.canvas = document.getElementById('globalAtmosphereCanvas') as HTMLCanvasElement;
    if (!this.canvas) return;
    this.context = this.canvas.getContext('2d') ?? undefined;
    if (!this.context) return;
    this.resizeAtmosphere();
    window.addEventListener('resize', this.resizeAtmosphere);
    this.createAtmosphereParticles();
    this.animateAtmosphere();
  }

  private resizeAtmosphere = (): void => {
    if (!this.canvas) return;
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
    this.createAtmosphereParticles();
  };

  private createAtmosphereParticles(): void {
    const count = Math.min((this.width * this.height) / 12000, 85);
    this.particles = Array.from({ length: count }, () => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      size: Math.random() * 2.4 + 1.1,
      opacity: Math.random() * 0.35 + 0.1,
      hue: Math.random() > 0.5 ? 270 : 200
    }));
  }

  private animateAtmosphere = (): void => {
    if (!this.context) return;
    this.context.clearRect(0, 0, this.width, this.height);
    for (let index = 0; index < this.particles.length; index++) {
      const particle = this.particles[index];
      particle.x += particle.vx;
      particle.y += particle.vy;
      if (particle.x < 0 || particle.x > this.width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > this.height) particle.vy *= -1;
      this.context.beginPath();
      this.context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      this.context.fillStyle = `hsla(${particle.hue}, 80%, 70%, ${particle.opacity})`;
      this.context.shadowBlur = 16;
      this.context.shadowColor = `hsla(${particle.hue}, 80%, 60%, .25)`;
      this.context.fill();
      this.context.shadowBlur = 0;
      for (let next = index + 1; next < this.particles.length; next++) {
        const other = this.particles[next];
        const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
        if (distance < 120) {
          this.context.beginPath();
          this.context.strokeStyle = `rgba(187,134,252,${(1 - distance / 120) * .18})`;
          this.context.moveTo(particle.x, particle.y);
          this.context.lineTo(other.x, other.y);
          this.context.stroke();
        }
      }
    }
    this.animationId = requestAnimationFrame(this.animateAtmosphere);
  };
  
  // ✅ متغير للتأكد إذا كنا في صفحة تسجيل الدخول
  isLoginPage = false;

  constructor(public router: Router, public languageService: LanguageService) {
    this.routeSubscription = this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.isLoginPage = event.urlAfterRedirects === '/login' || event.urlAfterRedirects === '/';
      this.updateDocumentDirection();
    });
    this.languageSubscription = this.languageService.language$.subscribe(() => this.updateDocumentDirection());
  }

  prepareRoute(outlet: RouterOutlet): string {
    return outlet?.activatedRouteData?.['animation'] || 'page';
  }

  get isAdminPage(): boolean {
    return this.router.url.startsWith('/admin');
  }

  get isCustomerMenuPage(): boolean {
    return this.router.url === '/menu' || this.router.url.startsWith('/menu/');
  }

  get isStaffPage(): boolean {
    return this.router.url.startsWith('/staff');
  }

  get isCashierPage(): boolean {
    return this.router.url.startsWith('/cashier');
  }

  get isSystemPage(): boolean {
    return this.isAdminPage || this.isStaffPage || this.isCashierPage;
  }

  get isCustomerPage(): boolean {
    return !this.isLoginPage && this.router.url !== '/' && !this.isSystemPage && !this.isAdminPage && !this.isStaffPage && !this.isCashierPage;
  }

  private updateDocumentDirection(): void {
    const useArabicDirection = (this.isCustomerPage || this.isCashierPage) && this.languageService.currentLanguage === 'ar';
    document.documentElement.dir = useArabicDirection ? 'rtl' : 'ltr';
    document.documentElement.lang = useArabicDirection ? 'ar' : 'en';
  }

  backFromStaff(): void {
    this.router.navigate(['/admin/dashboard']);
  }
}