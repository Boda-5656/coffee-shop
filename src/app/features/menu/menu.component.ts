import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { Category, MenuItem } from '../../features/menu/menu.data';
import { MenuService } from '../../features/menu/menu.service';
import { BasketService } from '../../features/basket/basket.service';
import { ToastService } from '../../core/services/toast.service';
import { LanguageService } from '../../core/services/language.service';
import { prefersReducedMotion } from '../../core/utils/motion';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit, OnDestroy {
  categories: Category[] = [];
  activeCategory: Category | null = null;
  isMenuOpen = false;
  isProductView = false;

  private subscriptions = new Subscription();
  private canvas?: HTMLCanvasElement;
  private ctx?: CanvasRenderingContext2D;

  private particles: Array<any> = [];
  private mouse = { x: null as number | null, y: null as number | null, radius: 150 };
  private animationId = 0;
  private width = 0;
  private height = 0;

  constructor(
    private menuService: MenuService,
    private basketService: BasketService,
    private toastService: ToastService,
    public languageService: LanguageService
  ) {}

  ngOnInit(): void {
    this.categories = this.menuService.getCategories();
    if (this.categories.length > 0) {
      this.activeCategory = this.categories[0];
      this.menuService.setActiveCategory(this.categories[0].id);
    }

    this.subscriptions.add(this.menuService.activeCategory$.subscribe(cat => this.activeCategory = cat));
    this.subscriptions.add(this.menuService.categories$.subscribe(categories => {
      this.categories = categories;
      this.activeCategory = categories.find(category => category.id === this.activeCategory?.id) || categories[0] || null;
    }));
    this.subscriptions.add(this.menuService.isMenuOpen$.subscribe(isOpen => this.isMenuOpen = isOpen));

    this.initCanvas();
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = 0;
    }
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('mousemove', this.onMouseMove);
    window.removeEventListener('mouseleave', this.onMouseLeave);
  }

  private initCanvas(): void {
    if (prefersReducedMotion()) return;
    this.canvas = document.getElementById('menuBgCanvas') as HTMLCanvasElement;
    if (!this.canvas) return;

    // FIX: Safely assign the context to avoid null assignment errors
    const context = this.canvas.getContext('2d');
    if (!context) return;
    this.ctx = context;

    this.resize();
    window.addEventListener('resize', this.onResize);
    window.addEventListener('mousemove', this.onMouseMove);
    window.addEventListener('mouseleave', this.onMouseLeave);
    this.createParticles();
    this.animate();
  }

  private onResize = (): void => { this.resize(); this.createParticles(); };
  private onMouseMove = (e: MouseEvent): void => { this.mouse.x = e.clientX; this.mouse.y = e.clientY; };
  private onMouseLeave = (): void => { this.mouse.x = null; this.mouse.y = null; };

  private resize(): void {
    if (!this.canvas || !this.ctx) return;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  private createParticles(): void {
    this.particles = [];
    const count = Math.min(Math.floor((this.width * this.height) / 9000), 120);
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2.5 + 1,
        density: Math.random() * 30 + 1,
        opacity: Math.random() * 0.5 + 0.2,
        hue: Math.random() > 0.5 ? 28 : 34
      });
    }
  }

  private animate = (): void => {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.width, this.height);
    
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      if (this.mouse.x !== null && this.mouse.y !== null) {
        const dx = this.mouse.x - p.x;
        const dy = this.mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < this.mouse.radius && dist > 0) {
          const force = ((this.mouse.radius - dist) / this.mouse.radius) * p.density * 0.6;
          p.x -= (dx / dist) * force;
          p.y -= (dy / dist) * force;
        }
      }
      p.x += p.vx; p.y += p.vy;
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
          this.ctx.strokeStyle = `rgba(185, 207, 177, ${(1 - dist / 120) * 0.25})`;
          this.ctx.lineWidth = 1;
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.stroke();
        }
      }
    }
    this.animationId = requestAnimationFrame(this.animate);
  };

  openMenu(): void {
    if (this.categories.length === 0) return;
    if (!this.activeCategory) this.menuService.setActiveCategory(this.categories[0].id);
    this.isProductView = false;
    this.menuService.openMenu();
  }

  closeMenu(): void { this.menuService.closeMenu(); }

  selectCategory(id: string): void {
    const cat = this.categories.find(c => c.id === id);
    if (!cat) return;
    this.activeCategory = cat;
    this.menuService.setActiveCategory(id);
    this.isMenuOpen = true;
    this.menuService.openMenu();
    this.isProductView = true;
  }

  backToCategories(): void { this.isProductView = false; }

  addToCart(item: MenuItem): void {
    if (item.available === false) return;
    this.basketService.addItem({ id: item.id, name: item.name, price: item.price, image: item.image, quantity: 1 });
    this.toastService.show(`${item.name} added to basket`);
  }

  trackByItemId(index: number, item: MenuItem): string { return item.id; }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (img.dataset['fallback'] === 'true') return;
    img.dataset['fallback'] = 'true';
    img.src = 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=450&fit=crop';
  }
}