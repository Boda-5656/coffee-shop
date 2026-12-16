import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { MenuItem } from '../../menu.data';

@Component({
  selector: 'app-menu-item-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu-item-card.component.html',
  styleUrls: ['./menu-item-card.component.css']
})
export class MenuItemCardComponent {

  @Input() item!: MenuItem;

  @Output() addToCart =
    new EventEmitter<MenuItem>();

  onAddToCart(): void {
    this.addToCart.emit(this.item);
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;

    img.src =
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=300&fit=crop';
  }
}