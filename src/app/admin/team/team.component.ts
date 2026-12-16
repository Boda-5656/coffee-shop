import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, User } from '../../core/auth/auth.service';
import { prefersReducedMotion } from '../../core/utils/motion';

@Component({
  selector: 'app-admin-team',
  standalone: false,
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.css', '../admin-mobile.css']
})
export class TeamComponent implements OnInit, OnDestroy {
  showForm = false;
  editingUserId: number | null = null;
  passwordFieldType: 'password' | 'text' = 'password';
  readonly visiblePasswords = new Set<number>();
  formError = '';
  newUser = { name: '', username: '', password: '', role: 'staff' as 'manager' | 'staff' | 'cashier' };
  readonly permissions = ['menu.manage', 'orders.manage', 'reports.view', 'staff.view'];
  private canvas?: HTMLCanvasElement;
  private context?: CanvasRenderingContext2D;
  private animationId = 0;
  private particles: Array<{ x: number; y: number; vx: number; vy: number; size: number; opacity: number; hue: number }> = [];
  private pointer = { x: null as number | null, y: null as number | null, radius: 150 };
  private width = 0;
  private height = 0;

  constructor(public authService: AuthService, private router: Router) {}

  backToSystem(): void {
    this.router.navigate(['/admin/dashboard']);
  }

  ngOnInit(): void {
    this.initializeAtmosphere();
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animationId);
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('mousemove', this.handleMouseMove);
    window.removeEventListener('mouseleave', this.handleMouseLeave);
  }

  private initializeAtmosphere(): void {
    if (prefersReducedMotion()) return;
    this.canvas = document.getElementById('teamCanvas') as HTMLCanvasElement;
    if (!this.canvas) return;
    this.context = this.canvas.getContext('2d') ?? undefined;
    if (!this.context) return;
    this.resizeCanvas();
    this.createParticles();
    window.addEventListener('resize', this.handleResize);
    window.addEventListener('mousemove', this.handleMouseMove);
    window.addEventListener('mouseleave', this.handleMouseLeave);
    this.animateAtmosphere();
  }

  private handleResize = (): void => {
    this.resizeCanvas();
    this.createParticles();
  };

  private handleMouseMove = (event: MouseEvent): void => {
    this.pointer.x = event.clientX;
    this.pointer.y = event.clientY;
  };

  private handleMouseLeave = (): void => {
    this.pointer.x = null;
    this.pointer.y = null;
  };

  private resizeCanvas(): void {
    if (!this.canvas) return;
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  }

  private createParticles(): void {
    const count = Math.min((this.width * this.height) / 11000, 90);
    this.particles = Array.from({ length: count }, () => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      size: Math.random() * 3 + 1.4,
      opacity: Math.random() * 0.35 + 0.12,
      hue: Math.random() > 0.5 ? 28 : 34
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
      if (this.pointer.x !== null && this.pointer.y !== null) {
        const dx = this.pointer.x - particle.x;
        const dy = this.pointer.y - particle.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 0 && distance < this.pointer.radius) {
          const force = (this.pointer.radius - distance) / this.pointer.radius * 0.35;
          particle.x -= dx / distance * force;
          particle.y -= dy / distance * force;
        }
      }
      this.context.beginPath();
      this.context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      this.context.fillStyle = `hsla(${particle.hue}, 80%, 70%, ${particle.opacity})`;
      this.context.shadowBlur = 12;
      this.context.shadowColor = `hsla(${particle.hue}, 80%, 60%, .25)`;
      this.context.fill();
      this.context.shadowBlur = 0;
      for (let next = index + 1; next < this.particles.length; next++) {
        const other = this.particles[next];
        const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
        if (distance < 115) {
          this.context.beginPath();
          this.context.strokeStyle = `rgba(185, 207, 177,${(1 - distance / 115) * .2})`;
          this.context.moveTo(particle.x, particle.y);
          this.context.lineTo(other.x, other.y);
          this.context.stroke();
        }
      }
    }
    this.animationId = requestAnimationFrame(this.animateAtmosphere);
  };

  get users(): User[] { return this.authService.getUsers(); }

  togglePasswordVisibility(): void {
    this.passwordFieldType = this.passwordFieldType === 'password' ? 'text' : 'password';
  }

  toggleUserPassword(userId: number): void {
    if (this.visiblePasswords.has(userId)) {
      this.visiblePasswords.delete(userId);
    } else {
      this.visiblePasswords.add(userId);
    }
  }

  editUser(user: User): void {
    if (user.role !== 'manager' && user.role !== 'staff' && user.role !== 'cashier') return;
    this.editingUserId = user.id;
    this.newUser = { name: user.name, username: user.username, password: user.password, role: user.role };
    this.passwordFieldType = 'password';
    this.formError = '';
    this.showForm = true;
  }

  cancelEdit(): void {
    this.editingUserId = null;
    this.newUser = { name: '', username: '', password: '', role: 'staff' };
    this.formError = '';
    this.showForm = false;
  }

  addUser(): void {
    if (!this.newUser.name.trim() || !this.newUser.username.trim() || this.newUser.password.length < 6) {
      this.formError = 'Enter a name, username, and password of at least 6 characters.';
      return;
    }
    const permissions = this.newUser.role === 'manager'
      ? ['menu.manage', 'orders.manage', 'reports.view', 'staff.view']
      : this.newUser.role === 'cashier'
        ? ['orders.view', 'orders.update', 'payments.manage']
        : ['orders.view', 'orders.update'];

    if (this.editingUserId !== null) {
      this.authService.updateUser(this.editingUserId, { ...this.newUser, role: this.newUser.role });
    } else {
      this.authService.addUser({ ...this.newUser, active: true, permissions });
    }
    this.cancelEdit();
    this.passwordFieldType = 'password';
  }

  deactivate(user: User): void { this.authService.deactivateUser(user.id); }
  delete(user: User): void { this.authService.deleteUser(user.id); }
}
