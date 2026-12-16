import {
  Component,
  OnInit,
  OnDestroy
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  FormControl,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { Router } from '@angular/router';

import { AuthService } from '../../../core/auth/auth.service';
import { prefersReducedMotion } from '../../../core/utils/motion';


@Component({
  selector: 'app-login',
  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule
  ],

  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export default class LoginComponent
  implements OnInit, OnDestroy {


  passwordFieldType = 'password';

  loginForm: FormGroup;


  // ==========================================
  // CANVAS
  // ==========================================

  private canvas!: HTMLCanvasElement;

  private ctx!: CanvasRenderingContext2D;

  private particles: any[] = [];

  private mouse = {
    x: null as number | null,
    y: null as number | null,
    radius: 150
  };

  private animationId = 0;

  private width = 0;

  private height = 0;


  // ==========================================
  // CONSTRUCTOR
  // ==========================================

  constructor(
    private authService: AuthService,
    private router: Router
  ) {

    this.loginForm =
      new FormGroup({

        username:
          new FormControl(
            '',
            [
              Validators.required,
              Validators.minLength(3)
            ]
          ),

        password:
          new FormControl(
            '',
            [
              Validators.required,
              Validators.minLength(6)
            ]
          )

      });

  }


  // ==========================================
  // INIT
  // ==========================================

  ngOnInit(): void {

    this.initCanvas();

  }


  // ==========================================
  // DESTROY
  // ==========================================

  ngOnDestroy(): void {

    if (this.animationId) {

      cancelAnimationFrame(
        this.animationId
      );

    }

    window.removeEventListener(
      'resize',
      this.onResize
    );

    window.removeEventListener(
      'mousemove',
      this.onMouseMove
    );

    window.removeEventListener(
      'mouseleave',
      this.onMouseLeave
    );

  }


  // ==========================================
  // CANVAS INIT
  // ==========================================

  private initCanvas(): void {
    if (prefersReducedMotion()) return;

    this.canvas =
      document.getElementById(
        'bgCanvas'
      ) as HTMLCanvasElement;


    if (!this.canvas) {

      return;

    }


    const context =
      this.canvas.getContext('2d');


    if (!context) {

      return;

    }


    this.ctx = context;


    this.resize();


    window.addEventListener(
      'resize',
      this.onResize
    );

    window.addEventListener(
      'mousemove',
      this.onMouseMove
    );

    window.addEventListener(
      'mouseleave',
      this.onMouseLeave
    );


    this.createParticles();

    this.animate();

  }


  // ==========================================
  // RESIZE
  // ==========================================

  private onResize = (): void => {

    this.resize();

    this.createParticles();

  };


  // ==========================================
  // MOUSE MOVE
  // ==========================================

  private onMouseMove = (
    event: MouseEvent
  ): void => {

    this.mouse.x =
      event.clientX;

    this.mouse.y =
      event.clientY;

  };


  // ==========================================
  // MOUSE LEAVE
  // ==========================================

  private onMouseLeave = (): void => {

    this.mouse.x = null;

    this.mouse.y = null;

  };


  // ==========================================
  // RESIZE CANVAS
  // ==========================================

  private resize(): void {

    if (!this.canvas) {

      return;

    }


    this.width =
      window.innerWidth;

    this.height =
      window.innerHeight;


    this.canvas.width =
      this.width;

    this.canvas.height =
      this.height;

  }


  // ==========================================
  // CREATE PARTICLES
  // ==========================================

  private createParticles(): void {

    this.particles = [];


    const count =
      Math.min(
        (this.width * this.height) / 9000,
        120
      );


    for (
      let i = 0;
      i < count;
      i++
    ) {

      this.particles.push({

        x:
          Math.random() *
          this.width,

        y:
          Math.random() *
          this.height,

        vx:
          (Math.random() - 0.5) *
          0.5,

        vy:
          (Math.random() - 0.5) *
          0.5,

        size:
          Math.random() *
          2.5 + 1,

        density:
          Math.random() *
          30 + 1,

        opacity:
          Math.random() *
          0.5 + 0.2,

        hue:
          Math.random() > 0.5
            ? 28
            : 34

      });

    }

  }


  // ==========================================
  // ANIMATION
  // ==========================================

  private animate = (): void => {

    if (!this.ctx) {

      return;

    }


    this.ctx.clearRect(
      0,
      0,
      this.width,
      this.height
    );


    for (
      let i = 0;
      i < this.particles.length;
      i++
    ) {

      const p =
        this.particles[i];


      // Mouse effect

      if (
        this.mouse.x !== null &&
        this.mouse.y !== null
      ) {

        const dx =
          this.mouse.x - p.x;

        const dy =
          this.mouse.y - p.y;

        const distance =
          Math.sqrt(
            dx * dx +
            dy * dy
          );


        if (
          distance <
          this.mouse.radius &&
          distance > 0
        ) {

          const force =
            (
              (this.mouse.radius - distance) /
              this.mouse.radius
            ) *
            p.density *
            0.6;


          p.x -=
            (dx / distance) *
            force;

          p.y -=
            (dy / distance) *
            force;

        }

      }


      // Movement

      p.x += p.vx;

      p.y += p.vy;


      // Bounce

      if (
        p.x < 0 ||
        p.x > this.width
      ) {

        p.vx *= -1;

      }


      if (
        p.y < 0 ||
        p.y > this.height
      ) {

        p.vy *= -1;

      }


      // Particle

      this.ctx.beginPath();

      this.ctx.arc(
        p.x,
        p.y,
        p.size,
        0,
        Math.PI * 2
      );


      this.ctx.fillStyle =
        `hsla(
          ${p.hue},
          80%,
          70%,
          ${p.opacity}
        )`;


      this.ctx.shadowBlur = 15;


      this.ctx.shadowColor =
        `hsla(
          ${p.hue},
          80%,
          60%,
          0.3
        )`;


      this.ctx.fill();


      this.ctx.shadowBlur = 0;


      // Connections

      for (
        let j = i + 1;
        j < this.particles.length;
        j++
      ) {

        const p2 =
          this.particles[j];


        const dx =
          p.x - p2.x;

        const dy =
          p.y - p2.y;


        const distance =
          Math.sqrt(
            dx * dx +
            dy * dy
          );


        if (distance < 120) {

          this.ctx.beginPath();


          const opacity =
            1 -
            distance / 120;


          this.ctx.strokeStyle =
            `rgba(
              197, 138, 88,
              ${opacity * 0.25}
            )`;


          this.ctx.lineWidth = 1;


          this.ctx.moveTo(
            p.x,
            p.y
          );


          this.ctx.lineTo(
            p2.x,
            p2.y
          );


          this.ctx.stroke();

        }

      }

    }


    // Mouse connections

    if (
      this.mouse.x !== null &&
      this.mouse.y !== null
    ) {

      for (
        const p of this.particles
      ) {

        const dx =
          this.mouse.x - p.x;

        const dy =
          this.mouse.y - p.y;


        const distance =
          Math.sqrt(
            dx * dx +
            dy * dy
          );


        if (
          distance <
          this.mouse.radius
        ) {

          this.ctx.beginPath();


          const opacity =
            1 -
            distance /
            this.mouse.radius;


          this.ctx.strokeStyle =
            `rgba(
              215, 182, 146,
              ${opacity * 0.4}
            )`;


          this.ctx.lineWidth = 0.8;


          this.ctx.moveTo(
            this.mouse.x,
            this.mouse.y
          );


          this.ctx.lineTo(
            p.x,
            p.y
          );


          this.ctx.stroke();

        }

      }

    }


    this.animationId =
      requestAnimationFrame(
        this.animate
      );

  };


  // ==========================================
  // LOGIN
  // ==========================================

  login(): void {

    if (
      this.loginForm.invalid
    ) {

      this.loginForm.markAllAsTouched();

      return;

    }


    const username =
      this.loginForm
        .get('username')
        ?.value
        ?.trim();


    const password =
      this.loginForm
        .get('password')
        ?.value;


    const success =
      this.authService.login(
        username,
        password
      );


    if (success) {

      console.log(
        'Login successful'
      );


      this.router.navigate([
        this.authService.isAdmin() ? '/admin/dashboard' : this.authService.isCashier() ? '/cashier' : this.authService.isStaff() ? '/staff/orders' : '/home'
      ]);


    } else {

      alert(
        'Login failed, please check your username and password.'
      );

    }

  }


  // ==========================================
  // LOGOUT
  // ==========================================

  logout(): void {

    this.authService.logout();

    this.router.navigate(
      ['/login']
    );

  }


  // ==========================================
  // PASSWORD VISIBILITY
  // ==========================================

  togglePasswordVisibility(): void {

    this.passwordFieldType =
      this.passwordFieldType === 'password'
        ? 'text'
        : 'password';

  }

}