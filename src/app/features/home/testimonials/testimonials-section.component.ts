import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';
import { TestimonialsService, Testimonial } from '../../../core/services/testimonials.service';
import { Subscription } from 'rxjs';
import { LanguageService } from '../../../core/services/language.service';
import { prefersReducedMotion } from '../../../core/utils/motion';

Swiper.use([Navigation, Pagination]);

@Component({
  selector: 'app-testimonials-section',
  standalone: false,
  templateUrl: './testimonials-section.component.html',
  styleUrls: ['./testimonials-section.component.css']
})
export class TestimonialsSectionComponent implements AfterViewInit, OnDestroy {

  // ─── Floating Particles (Same as Home Page) ───
  particles = Array.from({ length: 20 }, () => ({
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 15,
    duration: 10 + Math.random() * 10,
    size: 3 + Math.random() * 5
  }));

  Testimoniales: Testimonial[] = [];
  private sub: Subscription | null = null;
  private swiperInstance: any = null;
  private canvas!: HTMLCanvasElement;
  private ctx!: CanvasRenderingContext2D;
  private particlesCanvas: any[] = [];
  private mouse = { x: null as number | null, y: null as number | null, radius: 150 };
  private animationId!: number;
  private width!: number;
  private height!: number;

  constructor(private testimonialsService: TestimonialsService, public languageService: LanguageService) {
    this.Testimoniales = this.testimonialsService.getAll();
  }

  ngAfterViewInit(): void {
    this.sub = this.testimonialsService.items$.subscribe(items => {
      this.Testimoniales = items;
      if (this.swiperInstance && typeof this.swiperInstance.update === 'function') {
        setTimeout(() => this.swiperInstance.update(), 50);
      }
    });

    this.initCanvas();

    this.swiperInstance = new Swiper('.swiper', {
      loop: true,
      modules: [Navigation, Pagination],
      slidesPerView: 1,
      spaceBetween: 10,
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
      },
      breakpoints: {
        640: { slidesPerView: 2, spaceBetween: 20 },
        768: { slidesPerView: 3, spaceBetween: 30 },
        1024: { slidesPerView: 4, spaceBetween: 40 },
      }
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    cancelAnimationFrame(this.animationId);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('mousemove', this.onMouseMove);
    window.removeEventListener('mouseleave', this.onMouseLeave);
    try { this.swiperInstance?.destroy(true, true); } catch {}
  }

  private initCanvas(): void {
    if (prefersReducedMotion()) return;
    this.canvas = document.getElementById('testimonialsBgCanvas') as HTMLCanvasElement;
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d')!;
    this.resize();

    window.addEventListener('resize', this.onResize);
    window.addEventListener('mousemove', this.onMouseMove);
    window.addEventListener('mouseleave', this.onMouseLeave);

    this.createParticles();
    this.animate();
  }

  private onResize = () => {
    this.resize();
    this.createParticles();
  };

  private onMouseMove = (e: MouseEvent) => {
    this.mouse.x = e.clientX;
    this.mouse.y = e.clientY;
  };

  private onMouseLeave = () => {
    this.mouse.x = null;
    this.mouse.y = null;
  };

  private resize(): void {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  }

  private createParticles(): void {
    this.particlesCanvas = [];
    const count = Math.min((this.width * this.height) / 9000, 100);

    for (let i = 0; i < count; i++) {
      this.particlesCanvas.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2.2 + 0.8,
        density: Math.random() * 28 + 1,
        opacity: Math.random() * 0.5 + 0.15,
        hue: Math.random() > 0.5 ? 28 : 34
      });
    }
  }

  private animate = () => {
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let i = 0; i < this.particlesCanvas.length; i++) {
      const p = this.particlesCanvas[i];

      if (this.mouse.x != null && this.mouse.y != null) {
        const dx = this.mouse.x - p.x;
        const dy = this.mouse.y - p.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < this.mouse.radius) {
          const forceX = (dx / distance) * ((this.mouse.radius - distance) / this.mouse.radius) * p.density * 0.5;
          const forceY = (dy / distance) * ((this.mouse.radius - distance) / this.mouse.radius) * p.density * 0.5;
          p.x -= forceX;
          p.y -= forceY;
        }
      }

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > this.width) p.vx *= -1;
      if (p.y < 0 || p.y > this.height) p.vy *= -1;

      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, ${p.opacity})`;
      this.ctx.shadowBlur = 12;
      this.ctx.shadowColor = `hsla(${p.hue}, 80%, 60%, 0.25)`;
      this.ctx.fill();
      this.ctx.shadowBlur = 0;

      for (let j = i + 1; j < this.particlesCanvas.length; j++) {
        const p2 = this.particlesCanvas[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          this.ctx.beginPath();
          const opacity = 1 - (dist / 120);
          this.ctx.strokeStyle = `rgba(185, 207, 177, ${opacity * 0.25})`;
          this.ctx.lineWidth = 1;
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.stroke();
        }
      }
    }

    if (this.mouse.x != null && this.mouse.y != null) {
      for (let i = 0; i < this.particlesCanvas.length; i++) {
        const p = this.particlesCanvas[i];
        const dx = this.mouse.x - p.x;
        const dy = this.mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < this.mouse.radius) {
          this.ctx.beginPath();
          const opacity = 1 - (dist / this.mouse.radius);
          this.ctx.strokeStyle = `rgba(216, 182, 107, ${opacity * 0.35})`;
          this.ctx.lineWidth = 0.8;
          this.ctx.moveTo(this.mouse.x, this.mouse.y);
          this.ctx.lineTo(p.x, p.y);
          this.ctx.stroke();
        }
      }
    }

    this.animationId = requestAnimationFrame(this.animate);
  };
}