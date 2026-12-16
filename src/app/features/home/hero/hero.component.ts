import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, HostListener, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { Language, LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export default class HeroSectionComponent implements OnInit, OnDestroy {

  isDark = true;
  language: Language = 'en';
  cardTransform = 'perspective(1400px) rotateY(-6deg) rotateX(2deg)';
  private languageSubscription?: Subscription;

  constructor(private languageService: LanguageService) {}

  // Canvas animation (same as login background)
  private canvas!: HTMLCanvasElement;
  private ctx!: CanvasRenderingContext2D;
  private canvasParticles: any[] = [];
  private canvasMouse = { x: null as number | null, y: null as number | null, radius: 150 };
  private animationId!: number;
  private width!: number;
  private height!: number;

  ngOnInit(): void {
    this.languageSubscription = this.languageService.language$.subscribe(language => {
      this.language = language;
    });
    this.initCanvas();
  }

  ngOnDestroy(): void {
    this.languageSubscription?.unsubscribe();
    cancelAnimationFrame(this.animationId);
    window.removeEventListener('resize', this.onCanvasResize);
    window.removeEventListener('mousemove', this.onCanvasMouseMove);
    window.removeEventListener('mouseleave', this.onCanvasMouseLeave);
  }

  // ===========================
  // 3D Card Tilt
  // ===========================
  @HostListener('mousemove', ['$event'])
  onCardMouseMove(event: MouseEvent): void {
    const target = event.currentTarget as HTMLElement;
    const card = target.querySelector('.section-content') as HTMLElement;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    this.cardTransform =
      `perspective(1400px)
      rotateY(${-6 + x * 10}deg)
      rotateX(${2 - y * 8}deg)`;
  }

  @HostListener('mouseleave')
  onCardMouseLeave(): void {
    this.cardTransform =
      'perspective(1400px) rotateY(-6deg) rotateX(2deg)';
  }

  // ===========================
  // Canvas Particle Network (Same as Login)
  // ===========================
  private initCanvas() {
    this.canvas = document.getElementById('heroCanvas') as HTMLCanvasElement;
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d')!;
    this.resizeCanvas();

    window.addEventListener('resize', this.onCanvasResize);
    window.addEventListener('mousemove', this.onCanvasMouseMove);
    window.addEventListener('mouseleave', this.onCanvasMouseLeave);

    this.createCanvasParticles();
    this.animateCanvas();
  }

  private onCanvasResize = () => {
    this.resizeCanvas();
    this.createCanvasParticles();
  };

  private onCanvasMouseMove = (e: MouseEvent) => {
    this.canvasMouse.x = e.clientX;
    this.canvasMouse.y = e.clientY;
  };

  private onCanvasMouseLeave = () => {
    this.canvasMouse.x = null;
    this.canvasMouse.y = null;
  };

  private resizeCanvas() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  }

  private createCanvasParticles() {
    this.canvasParticles = [];
    const count = Math.min((this.width * this.height) / 9000, 120);
    for (let i = 0; i < count; i++) {
      this.canvasParticles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2.5 + 1,
        density: (Math.random() * 30) + 1,
        opacity: Math.random() * 0.5 + 0.2,
        hue: Math.random() > 0.5 ? 270 : 200
      });
    }
  }

  private animateCanvas = () => {
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let i = 0; i < this.canvasParticles.length; i++) {
      const p = this.canvasParticles[i];

      // Mouse repel
      if (this.canvasMouse.x != null && this.canvasMouse.y != null) {
        const dx = this.canvasMouse.x - p.x;
        const dy = this.canvasMouse.y - p.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < this.canvasMouse.radius) {
          const forceX = (dx / distance) * ((this.canvasMouse.radius - distance) / this.canvasMouse.radius) * p.density * 0.6;
          const forceY = (dy / distance) * ((this.canvasMouse.radius - distance) / this.canvasMouse.radius) * p.density * 0.6;
          p.x -= forceX;
          p.y -= forceY;
        }
      }

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > this.width) p.vx *= -1;
      if (p.y < 0 || p.y > this.height) p.vy *= -1;

      // Draw particle
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, ${p.opacity})`;
      this.ctx.shadowBlur = 15;
      this.ctx.shadowColor = `hsla(${p.hue}, 80%, 60%, 0.3)`;
      this.ctx.fill();
      this.ctx.shadowBlur = 0;

      // Connect nearby particles
      for (let j = i + 1; j < this.canvasParticles.length; j++) {
        const p2 = this.canvasParticles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          this.ctx.beginPath();
          const opacity = 1 - (dist / 120);
          this.ctx.strokeStyle = `rgba(187, 134, 252, ${opacity * 0.25})`;
          this.ctx.lineWidth = 1;
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.stroke();
        }
      }
    }

    // Mouse connections
    if (this.canvasMouse.x != null && this.canvasMouse.y != null) {
      for (let i = 0; i < this.canvasParticles.length; i++) {
        const p = this.canvasParticles[i];
        const dx = this.canvasMouse.x - p.x;
        const dy = this.canvasMouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < this.canvasMouse.radius) {
          this.ctx.beginPath();
          const opacity = 1 - (dist / this.canvasMouse.radius);
          this.ctx.strokeStyle = `rgba(107, 208, 255, ${opacity * 0.4})`;
          this.ctx.lineWidth = 0.8;
          this.ctx.moveTo(this.canvasMouse.x, this.canvasMouse.y);
          this.ctx.lineTo(p.x, p.y);
          this.ctx.stroke();
        }
      }
    }

    this.animationId = requestAnimationFrame(this.animateCanvas);
  };
}