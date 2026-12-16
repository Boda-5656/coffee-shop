import { Component, OnDestroy, OnInit } from '@angular/core';
import { OrderService } from '../../../features/orders/order.service';
import { Order } from '../../models/order.model';
import { AuthService } from '../../../core/auth/auth.service';
import { prefersReducedMotion } from '../../../core/utils/motion';

@Component({
  selector: 'app-staff-orders',
  standalone: false,
  templateUrl: './staff-orders.component.html',
  styleUrls: ['./staff-orders.component.css']
})
export class StaffOrdersComponent implements OnInit, OnDestroy {
  readonly statuses: Order['status'][] = ['pending', 'preparing', 'ready', 'completed'];
  private canvas?: HTMLCanvasElement;
  private context?: CanvasRenderingContext2D;
  private animationId = 0;
  private width = 0;
  private height = 0;
  private particles: Array<{ x: number; y: number; vx: number; vy: number; size: number; opacity: number; hue: number }> = [];

  constructor(public orderService: OrderService, public authService: AuthService) {}

  ngOnInit(): void { this.initializeAtmosphere(); }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animationId);
    window.removeEventListener('resize', this.resizeAtmosphere);
  }

  private initializeAtmosphere(): void {
    if (prefersReducedMotion()) return;
    this.canvas = document.getElementById('staffOrdersCanvas') as HTMLCanvasElement;
    if (!this.canvas) return;
    this.context = this.canvas.getContext('2d') ?? undefined;
    if (!this.context) return;
    this.resizeAtmosphere();
    window.addEventListener('resize', this.resizeAtmosphere);
    this.createParticles();
    this.animateAtmosphere();
  }

  private resizeAtmosphere = (): void => {
    if (!this.canvas) return;
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
    this.createParticles();
  };

  private createParticles(): void {
    const count = Math.min((this.width * this.height) / 11000, 100);
    this.particles = Array.from({ length: count }, () => ({ x: Math.random() * this.width, y: Math.random() * this.height, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4, size: Math.random() * 3 + 1.2, opacity: Math.random() * 0.4 + 0.12, hue: Math.random() > 0.5 ? 28 : 34 }));
  }

  private animateAtmosphere = (): void => {
    if (!this.context) return;
    this.context.clearRect(0, 0, this.width, this.height);
    for (let index = 0; index < this.particles.length; index++) {
      const particle = this.particles[index];
      particle.x += particle.vx; particle.y += particle.vy;
      if (particle.x < 0 || particle.x > this.width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > this.height) particle.vy *= -1;
      this.context.beginPath(); this.context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      this.context.fillStyle = `hsla(${particle.hue}, 80%, 70%, ${particle.opacity})`;
      this.context.shadowBlur = 16; this.context.shadowColor = `hsla(${particle.hue}, 80%, 60%, .3)`; this.context.fill(); this.context.shadowBlur = 0;
      for (let next = index + 1; next < this.particles.length; next++) {
        const other = this.particles[next]; const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
        if (distance < 125) { this.context.beginPath(); this.context.strokeStyle = `rgba(185, 207, 177,${(1 - distance / 125) * .22})`; this.context.moveTo(particle.x, particle.y); this.context.lineTo(other.x, other.y); this.context.stroke(); }
      }
    }
    this.animationId = requestAnimationFrame(this.animateAtmosphere);
  };

  get orders(): Order[] {
    return this.orderService.getTodaysOrders().filter(order => order.status !== 'cancelled');
  }
  get activeOrders(): number { return this.orders.filter(order => order.status !== 'completed').length; }
  get pendingOrders(): number { return this.orders.filter(order => order.status === 'pending').length; }
  get readyOrders(): number { return this.orders.filter(order => order.status === 'ready').length; }

  getOrdersByStatus(status: Order['status']): Order[] {
    return this.orders
      .filter(order => order.status === status)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  update(order: Order, status: Order['status']): void {
    this.orderService.updateStatus(order.id, status);
  }

  moveStatus(order: Order, direction: 'prev' | 'next'): void {
    const currentIndex = this.statuses.indexOf(order.status);
    if (currentIndex === -1) return;

    const nextIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;
    if (nextIndex < 0 || nextIndex >= this.statuses.length) return;

    this.update(order, this.statuses[nextIndex]);
  }
}
