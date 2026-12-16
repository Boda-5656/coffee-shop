import { Injectable } from '@angular/core';
import {
  BehaviorSubject,
  Observable
} from 'rxjs';


/* =========================================================
   TESTIMONIAL MODEL
========================================================= */

export interface Testimonial {

  id: number;

  name: string;

  feedback: string;

  image: string;
}


/* =========================================================
   SERVICE
========================================================= */

@Injectable({
  providedIn: 'root'
})
export class TestimonialsService {

  /* =======================================================
     DEFAULT TESTIMONIALS
  ======================================================= */

  private testimonials: Testimonial[] = [

    {
      id: 1,

      name: 'Sarah Johnson',

      feedback:
        'The best coffee I have ever tasted! The atmosphere is amazing and the staff is incredibly friendly. My new favorite spot!',

      image:
        'assets/images/user-1.jpg'
    },


    {
      id: 2,

      name: 'Michael Chen',

      feedback:
        'Absolutely love the artisan blends here. You can really taste the quality in every cup. The latte art is beautiful too!',

      image:
        'assets/images/user-2.jpg'
    },


    {
      id: 3,

      name: 'Emma Williams',

      feedback:
        'A hidden gem! The cold brew is perfection and the pastries are always fresh. Highly recommend the caramel macchiato.',

      image:
        'assets/images/user-3.jpg'
    },


    {
      id: 4,

      name: 'David Brown',

      feedback:
        'Great place to work and relax. The WiFi is fast, the coffee is strong, and the ambiance is perfect for focusing.',

      image:
        'assets/images/user-4.jpg'
    },


    {
      id: 5,

      name: 'Lisa Anderson',

      feedback:
        'I come here every morning before work. The consistency is remarkable — every cup tastes just as good as the last!',

      image:
        'assets/images/user-5.jpg'
    }

  ];


  /* =======================================================
     STATE
  ======================================================= */

  private readonly _items$ =
    new BehaviorSubject<Testimonial[]>(
      [...this.testimonials]
    );


  /* =======================================================
     PUBLIC OBSERVABLE
  ======================================================= */

  readonly items$: Observable<Testimonial[]> =
    this._items$.asObservable();


  /* =======================================================
     GET ALL
  ======================================================= */

  getAll(): Testimonial[] {

    return [
      ...this.testimonials
    ];
  }


  /* =======================================================
     ADD
  ======================================================= */

  add(
    testimonial: Omit<Testimonial, 'id'>
  ): void {

    const newTestimonial: Testimonial = {

      ...testimonial,

      id: Date.now()

    };


    this.testimonials = [

      ...this.testimonials,

      newTestimonial

    ];


    this.emit();
  }


  /* =======================================================
     DELETE
  ======================================================= */

  delete(id: number): void {

    this.testimonials =
      this.testimonials.filter(
        testimonial =>
          testimonial.id !== id
      );


    this.emit();
  }


  /* =======================================================
     PRIVATE EMIT
  ======================================================= */

  private emit(): void {

    this._items$.next([
      ...this.testimonials
    ]);
  }
}