import {
  Component,
  OnInit,
  OnDestroy,
  ElementRef,
  ViewChild
} from '@angular/core';

import { Router } from '@angular/router';

import {
  Observable
} from 'rxjs';

import {
  BasketService,
  BasketItem
} from '../../features/basket/basket.service';

import {
  ToastService
} from '../../core/services/toast.service';
import { LanguageService } from '../../core/services/language.service';


@Component({
  selector: 'app-basket',
  standalone: false,
  templateUrl: './basket.component.html',
  styleUrls: ['./basket.component.css']
})
export class BasketComponent implements OnInit, OnDestroy {

  @ViewChild('basketSidebar')
  basketSidebar!: ElementRef<HTMLElement>;


  /* =========================
     OBSERVABLES
  ========================= */

  basketItems$: Observable<BasketItem[]>;
  totalPrice$: Observable<number>;
  itemCount$: Observable<number>;


  /* =========================
     STATE
  ========================= */

  isOpen = false;


  /* =========================
     CONSTRUCTOR
  ========================= */

  constructor(
    public basketService: BasketService,
    private toastService: ToastService,
    private router: Router,
    public languageService: LanguageService
  ) {

    this.basketItems$ =
      this.basketService.basketItems$;

    this.totalPrice$ =
      this.basketService.totalPrice$;

    this.itemCount$ =
      this.basketService.itemCount$;
  }


  /* =========================
     LIFECYCLE
  ========================= */

  ngOnInit(): void {
    // Nothing required here.
  }


  ngOnDestroy(): void {
    this.removeMouseListeners();
  }


  /* =========================
     OPEN / CLOSE BASKET
  ========================= */

  toggleBasket(): void {

    this.isOpen = !this.isOpen;

    if (this.isOpen) {

      setTimeout(() => {
        this.addMouseListeners();
      }, 100);

    } else {

      this.removeMouseListeners();
    }
  }


  closeBasket(): void {

    this.isOpen = false;

    this.removeMouseListeners();
  }


  /* =========================
     MOUSE EFFECT
  ========================= */

  private addMouseListeners(): void {

    window.addEventListener(
      'mousemove',
      this.handleMouseMove
    );
  }


  private removeMouseListeners(): void {

    window.removeEventListener(
      'mousemove',
      this.handleMouseMove
    );

    if (this.basketSidebar) {

      this.basketSidebar.nativeElement.style.transform = '';
    }


    document
      .querySelectorAll('.basket-item')
      .forEach((element) => {

        const item =
          element as HTMLElement;

        item.style.transform = '';

        item.style.removeProperty('--mouse-x');
        item.style.removeProperty('--mouse-y');
      });
  }


  private handleMouseMove = (
    event: MouseEvent
  ): void => {

    if (!this.isOpen) {
      return;
    }


    /* =========================
       SIDEBAR TILT
    ========================= */

    if (this.basketSidebar) {

      const sidebar =
        this.basketSidebar.nativeElement;

      const rect =
        sidebar.getBoundingClientRect();

      const y =
        event.clientY - rect.top;

      const centerY =
        rect.height / 2;

      if (centerY !== 0) {

        const rotateX =
          ((y - centerY) / centerY) * -1.2;

        sidebar.style.transform =
          `perspective(1800px)
           translateX(0)
           rotateX(${rotateX}deg)`;
      }
    }


    /* =========================
       CARD TILT
    ========================= */

    const items =
      document.querySelectorAll(
        '.basket-item'
      );


    items.forEach((element) => {

      const item =
        element as HTMLElement;

      const rect =
        item.getBoundingClientRect();


      const x =
        event.clientX - rect.left;

      const y =
        event.clientY - rect.top;


      const inside =
        x >= 0 &&
        x <= rect.width &&
        y >= 0 &&
        y <= rect.height;


      if (inside) {

        const centerX =
          rect.width / 2;

        const centerY =
          rect.height / 2;


        if (
          centerX === 0 ||
          centerY === 0
        ) {
          return;
        }


        const rotateX =
          ((y - centerY) / centerY) * -3;


        const rotateY =
          ((x - centerX) / centerX) * 3;


        item.style.transform =
          `perspective(1000px)
           rotateX(${rotateX}deg)
           rotateY(${rotateY}deg)
           scale3d(1.015, 1.015, 1.015)`;


        item.style.setProperty(
          '--mouse-x',
          `${x}px`
        );

        item.style.setProperty(
          '--mouse-y',
          `${y}px`
        );

      } else {

        item.style.transform =
          `perspective(1000px)
           rotateX(0deg)
           rotateY(0deg)
           scale3d(1,1,1)`;
      }
    });
  };


  /* =========================
     REMOVE ITEM
  ========================= */

  removeItem(itemId: string): void {

    this.basketService.removeItem(itemId);

    this.toastService.show(
      'Item removed from basket'
    );
  }


  /* =========================
     UPDATE QUANTITY
  ========================= */

  updateQuantity(
    itemId: string,
    quantity: number
  ): void {

    const parsedQuantity =
      Number(quantity);


    if (
      !Number.isFinite(parsedQuantity) ||
      parsedQuantity < 1
    ) {

      this.basketService.updateQuantity(
        itemId,
        1
      );

      return;
    }


    this.basketService.updateQuantity(
      itemId,
      Math.floor(parsedQuantity)
    );
  }


  /* =========================
     INCREASE
  ========================= */

  increaseQuantity(
    item: BasketItem
  ): void {

    this.basketService.updateQuantity(
      item.id,
      item.quantity + 1
    );
  }


  /* =========================
     DECREASE
  ========================= */

  decreaseQuantity(
    item: BasketItem
  ): void {

    if (item.quantity > 1) {

      this.basketService.updateQuantity(
        item.id,
        item.quantity - 1
      );

    } else {

      this.removeItem(item.id);
    }
  }


  /* =========================
     CLEAR BASKET
  ========================= */

  clearBasket(): void {

    this.basketService.clearBasket();

    this.toastService.show(
      'Basket cleared'
    );
  }


  /* =========================
     CHECKOUT
  ========================= */

  submitOrder(): void {

    const items =
      this.basketService.getBasketItems();


    if (items.length === 0) {

      this.toastService.show(
        'Basket is empty! Add items to continue.'
      );

      return;
    }


    this.closeBasket();

    this.router.navigate([
      '/checkout'
    ]);
  }


  /* =========================
     GO TO MENU
  ========================= */

  goToMenu(): void {

    this.closeBasket();

    this.router.navigate([
      '/menu',
      'hot'
    ]);
  }


  /* =========================
     TRACK BY
  ========================= */

  trackByItemId(
    index: number,
    item: BasketItem
  ): string {

    return item.id;
  }

}