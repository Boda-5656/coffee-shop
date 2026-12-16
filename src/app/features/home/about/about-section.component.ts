import { Component, HostListener, OnInit, OnDestroy } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';
import { prefersReducedMotion } from '../../../core/utils/motion';

@Component({
  selector: 'app-about-section',
  standalone: false,
  templateUrl: './about-section.component.html',
  styleUrl: './about-section.component.css'
})
export class AboutSectionComponent implements OnInit, OnDestroy {
  constructor(public languageService: LanguageService) {}

  cardTransform = 'perspective(1400px) rotateY(5deg) rotateX(-2deg)';

  // Canvas animation
  private canvas!: HTMLCanvasElement;
  private ctx!: CanvasRenderingContext2D;
  private canvasParticles: any[] = [];
  private canvasMouse = { x: null as number | null, y: null as number | null, radius: 150 };
  private animationId!: number;
  private width!: number;
  private height!: number;

  ngOnInit(): void {
    this.initCanvas();
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animationId);
    window.removeEventListener('resize', this.onCanvasResize);
    window.removeEventListener('mousemove', this.onCanvasMouseMove);
    window.removeEventListener('mouseleave', this.onCanvasMouseLeave);
  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    if (prefersReducedMotion() || window.innerWidth <= 874) return;
    const target = event.currentTarget as HTMLElement;
    const card = target.querySelector('.section-content') as HTMLElement;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    this.cardTransform = `perspective(1400px) rotateY(${5 - x * 10}deg) rotateX(${-2 + y * 6}deg)`;
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.cardTransform = 'perspective(1400px) rotateY(5deg) rotateX(-2deg)';
  }

  // ===========================
  // Canvas Particle Network
  // ===========================
  private initCanvas() {
    if (prefersReducedMotion()) return;
    this.canvas = document.getElementById('aboutCanvas') as HTMLCanvasElement;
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
        hue: Math.random() > 0.5 ? 28 : 34
      });
    }
  }

  private animateCanvas = () => {
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let i = 0; i < this.canvasParticles.length; i++) {
      const p = this.canvasParticles[i];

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

      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, ${p.opacity})`;
      this.ctx.shadowBlur = 15;
      this.ctx.shadowColor = `hsla(${p.hue}, 80%, 60%, 0.3)`;
      this.ctx.fill();
      this.ctx.shadowBlur = 0;

      for (let j = i + 1; j < this.canvasParticles.length; j++) {
        const p2 = this.canvasParticles[j];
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

    if (this.canvasMouse.x != null && this.canvasMouse.y != null) {
      for (let i = 0; i < this.canvasParticles.length; i++) {
        const p = this.canvasParticles[i];
        const dx = this.canvasMouse.x - p.x;
        const dy = this.canvasMouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < this.canvasMouse.radius) {
          this.ctx.beginPath();
          const opacity = 1 - (dist / this.canvasMouse.radius);
          this.ctx.strokeStyle = `rgba(216, 182, 107, ${opacity * 0.4})`;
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