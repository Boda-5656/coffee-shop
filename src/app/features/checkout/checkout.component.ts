import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { BasketItem, BasketService } from '../../features/basket/basket.service';
import { ToastService } from '../../core/services/toast.service';
import { OrderService } from '../orders/order.service';
import { LanguageService } from '../../core/services/language.service';
import { CheckoutService } from './checkout.service';
import { prefersReducedMotion } from '../../core/utils/motion';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit, OnDestroy {
  @ViewChild('checkoutCard') checkoutCard!: ElementRef;

  // Checkout State
  currentStep: number = 1;
  orderType: 'dine-in' | 'takeaway' = 'dine-in';
  currentOrderNumber: number = 1;
  finalOrderNumber: number = 1;
  
  customerName = '';
  phone = '';
  restaurantBranch = '';
  tableNumber = '';
  paymentMethod = 'Cash on Delivery';
  orderPlaced = false;
  
  basketItems: BasketItem[] = [];
  total = 0;
  itemCount = 0;
  orderSummaryItems: BasketItem[] = [];
  orderSummaryTotal = 0;
  
  private destroy$ = new Subject<void>();

  // Canvas & 3D State
  private canvas!: HTMLCanvasElement;
  private ctx!: CanvasRenderingContext2D;
  private particles: any[] = [];
  private mouse = { x: null as number | null, y: null as number | null, radius: 150 };
  private animationId!: number;
  private width!: number;
  private height!: number;

  constructor(
    public basketService: BasketService,
    private toastService: ToastService,
    private router: Router,
    private orderService: OrderService,
    private checkoutService: CheckoutService,
    public languageService: LanguageService
  ) {}

  ngOnInit(): void {
    this.initCanvas();
    this.loadBasketData();
    this.updateOrderNumberPreview();
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animationId);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('mousemove', this.onMouseMove);
    window.removeEventListener('mouseleave', this.onMouseLeave);
    this.destroy$.next();
    this.destroy$.complete();
  }

  private updateOrderNumberPreview(): void {
    this.currentOrderNumber = this.checkoutService.getNextOrderNumber();
  }

  onOrderTypeChange(): void {
    this.updateOrderNumberPreview();
    if (this.orderType === 'takeaway') {
      this.tableNumber = ''; // Clear table number if switched to takeaway
    }
  }

  private loadBasketData(): void {
    this.basketService.basketItems$.pipe(takeUntil(this.destroy$)).subscribe(items => {
      this.basketItems = items;
      this.itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
      if (!this.orderPlaced) this.orderSummaryItems = [...items];
    });
    this.basketService.totalPrice$.pipe(takeUntil(this.destroy$)).subscribe(total => {
      this.total = total;
      if (!this.orderPlaced) this.orderSummaryTotal = total;
    });
  }

  // --- 3D Tilt & Canvas Logic ---
  private initCanvas() {
    if (prefersReducedMotion()) return;
    this.canvas = document.getElementById('checkoutBgCanvas') as HTMLCanvasElement;
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d')!;
    this.resize();
    window.addEventListener('resize', this.onResize);
    window.addEventListener('mousemove', this.onMouseMove);
    window.addEventListener('mouseleave', this.onMouseLeave);
    this.createParticles();
    this.animate();
  }

  private onResize = () => { this.resize(); this.createParticles(); };
  private resize() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  }

  private onMouseMove = (e: MouseEvent) => {
    if (prefersReducedMotion()) return;
    this.mouse.x = e.clientX;
    this.mouse.y = e.clientY;
    
    if (this.checkoutCard) {
      const rect = this.checkoutCard.nativeElement.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;
      
      this.checkoutCard.nativeElement.style.transform = 
        `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    }
  };

  private onMouseLeave = () => {
    this.mouse.x = null;
    this.mouse.y = null;
    if (this.checkoutCard) {
      this.checkoutCard.nativeElement.style.transform = 
        `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    }
  };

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
          p.x -= (dx / distance) * ((this.mouse.radius - distance) / this.mouse.radius) * p.density * 0.6;
          p.y -= (dy / distance) * ((this.mouse.radius - distance) / this.mouse.radius) * p.density * 0.6;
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

  // --- Checkout Logic ---
  goToStep(step: number): void {
    if (step === 2 && this.currentStep === 1) {
      if (!this.customerName.trim() || !this.phone.trim() || !this.restaurantBranch.trim()) {
        this.toastService.show('Please fill in all details.');
        return;
      }
      if (this.orderType === 'dine-in') {
        const tableNum = Number(this.tableNumber);
        if (!this.tableNumber || !Number.isInteger(tableNum) || tableNum < 1 || tableNum > 30) {
          this.toastService.show('Please enter a valid table number (1-30).');
          return;
        }
      }
    }
    this.currentStep = step;
  }

  submitOrder(): void {
    if (this.orderPlaced) return;
    if (this.basketItems.length === 0) {
      this.toastService.show('Your basket is empty.');
      return;
    }

    this.currentOrderNumber = this.checkoutService.getNextOrderNumber();
    this.finalOrderNumber = this.currentOrderNumber;

    const orderItems = this.basketItems.map(item => ({ ...item }));
    const orderTotal = this.total;
    this.orderService.createOrder({
      orderNumber: this.finalOrderNumber,
      customerName: this.customerName.trim(),
      phone: this.phone.trim(),
      branch: this.restaurantBranch.trim(),
      orderType: this.orderType,
      tableNumber: this.tableNumber,
      paymentMethod: this.paymentMethod,
      items: orderItems,
      total: orderTotal
    });

    this.orderPlaced = true;
    this.currentStep = 3;
    this.orderSummaryItems = orderItems;
    this.orderSummaryTotal = orderTotal;
    this.itemCount = orderItems.reduce((sum, item) => sum + item.quantity, 0);
    this.basketService.clearBasket();
    this.currentOrderNumber = this.checkoutService.getNextOrderNumber();
    this.total = 0;
    this.basketItems = [];
    
    this.toastService.show(`✅ Order #${this.finalOrderNumber} confirmed!`);
  }

  goBack(): void {
    this.router.navigate(['/menu']);
  }
}