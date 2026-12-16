import { Component, OnInit, OnDestroy } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';
import { prefersReducedMotion } from '../../../core/utils/motion';

@Component({
  selector: 'app-gallary',
  standalone: false,
  templateUrl: './gallary.component.html',
  styleUrl: './gallary.component.css'
})
export class GallaryComponent implements OnInit, OnDestroy {
  constructor(public languageService: LanguageService) {}

  Images = [
    { img: "assets/images/gallery-1.jpg" },
    { img: "assets/images/gallery-2.jpg" },
    { img: "assets/images/gallery-3.jpg" },
    { img: "assets/images/gallery-4.jpg" },
    { img: "assets/images/gallery-5.jpg" },
    { img: "assets/images/gallery-6.jpg" }
  ];

  // Canvas Animation Variables
  private canvas!: HTMLCanvasElement;
  private ctx!: CanvasRenderingContext2D;
  private particles: any[] = [];
  private mouse = { x: null as number | null, y: null as number | null, radius: 150 };
  private animationId!: number;
  private width!: number;
  private height!: number;

  ngOnInit() {
    this.initCanvas();
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.animationId);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('mousemove', this.onMouseMove);
    window.removeEventListener('mouseleave', this.onMouseLeave);
  }

  private initCanvas() {
    if (prefersReducedMotion()) return;
    this.canvas = document.getElementById('galleryBgCanvas') as HTMLCanvasElement;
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

  private resize() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  }

  private createParticles() {
    this.particles = [];
    const count = Math.min((this.width * this.height) / 9000, 120);
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2.5 + 1,
        density: (Math.random() * 30) + 1,
        opacity: Math.random() * 0.5 + 0.2,
        hue: Math.random() > 0.5 ? 28 : 34 // Purple and Blue hues
      });
    }
  }

  private animate = () => {
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      
      // Mouse repel effect
      if (this.mouse.x != null && this.mouse.y != null) {
        const dx = this.mouse.x - p.x;
        const dy = this.mouse.y - p.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < this.mouse.radius) {
          const forceX = (dx / distance) * ((this.mouse.radius - distance) / this.mouse.radius) * p.density * 0.6;
          const forceY = (dy / distance) * ((this.mouse.radius - distance) / this.mouse.radius) * p.density * 0.6;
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

      // Connect nearby particles
      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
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

    this.animationId = requestAnimationFrame(this.animate);
  };
}