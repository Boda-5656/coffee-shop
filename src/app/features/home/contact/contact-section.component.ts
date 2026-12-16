import { Component, ViewChild, ElementRef, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../../core/services/toast.service';
import { LanguageService } from '../../../core/services/language.service';
import { FormsModule } from '@angular/forms';
import { prefersReducedMotion } from '../../../core/utils/motion';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-section.component.html',
  styleUrl: './contact-section.component.css'
})
export class ContactSectionComponent implements OnInit, OnDestroy {
  @ViewChild('formCard') formCard!: ElementRef;

  contact: Array<{ icon: string; label: string; description: string; href?: string }> = [
    { icon: 'fa-solid fa-location-dot', label: 'Location', description: '123 Campsite, Alexandria, Egypt' },
    { icon: 'fa-solid fa-envelope', label: 'Email', description: 'info@coffeewebsite.com', href: 'mailto:info@coffeewebsite.com' },
    { icon: 'fa-solid fa-phone', label: 'Phone', description: '+20 120 366 2380', href: 'tel:+201203662380' },
    { icon: 'fa-regular fa-clock', label: 'Working Hours', description: 'Mon - Sat: 9:00 AM - 5:00 PM' }
  ];

  name = '';
  email = '';
  message = '';
  submissionNotice = '';

  // Canvas Animation Properties
  private canvas!: HTMLCanvasElement;
  private ctx!: CanvasRenderingContext2D;
  private particles: any[] = [];
  private mouse = { x: null as number | null, y: null as number | null, radius: 150 };
  private animationId!: number;
  private width!: number;
  private height!: number;

  constructor(private toast: ToastService, public languageService: LanguageService) {}

  ngOnInit(): void {
    this.initCanvas();
    if (!prefersReducedMotion()) {
      window.addEventListener('mousemove', this.handleMouseMove);
    }
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animationId);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('mousemove', this.onMouseMove);
    window.removeEventListener('mouseleave', this.onMouseLeave);
    window.removeEventListener('mousemove', this.handleMouseMove);
    this.resetCardTilt();
  }

  // --- Canvas Background Logic (Exact Login Page Match) ---
  private initCanvas() {
    if (prefersReducedMotion()) return;
    this.canvas = document.getElementById('contactBgCanvas') as HTMLCanvasElement;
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
        hue: Math.random() > 0.5 ? 28 : 34
      });
    }
  }

  private animate = () => {
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      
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

    if (this.mouse.x != null && this.mouse.y != null) {
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        const dx = this.mouse.x - p.x;
        const dy = this.mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < this.mouse.radius) {
          this.ctx.beginPath();
          const opacity = 1 - (dist / this.mouse.radius);
          this.ctx.strokeStyle = `rgba(216, 182, 107, ${opacity * 0.4})`;
          this.ctx.lineWidth = 0.8;
          this.ctx.moveTo(this.mouse.x, this.mouse.y);
          this.ctx.lineTo(p.x, p.y);
          this.ctx.stroke();
        }
      }
    }

    this.animationId = requestAnimationFrame(this.animate);
  };

  // --- 3D Form Tilt Logic ---
  private handleMouseMove = (e: MouseEvent) => {
    if (!this.formCard) return;
    const rect = this.formCard.nativeElement.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    if (x > -50 && x < rect.width + 50 && y > -50 && y < rect.height + 50) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;
      
      this.formCard.nativeElement.style.transform = 
        `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    } else {
      this.resetCardTilt();
    }
  };

  private resetCardTilt(): void {
    if (this.formCard) {
      this.formCard.nativeElement.style.transform = 
        `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    }
  }

  submitForm(): void {
    const name = this.name.trim();
    const email = this.email.trim();
    const message = this.message.trim();
    if (!name || !email || !message) {
      this.toast.show(this.languageService.translate('Please fill all fields'));
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.toast.show(this.languageService.translate('Please enter a valid email address'));
      return;
    }

    const subject = encodeURIComponent(`Website inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:info@coffeewebsite.com?subject=${subject}&body=${body}`;
    this.submissionNotice = this.languageService.translate(
      'Your email app should open with your message. If it does not, email info@coffeewebsite.com.'
    );
  }
}