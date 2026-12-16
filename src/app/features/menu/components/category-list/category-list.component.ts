import {
  Component,
  OnInit,
  OnDestroy
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

import { Category } from '../../menu.data';
import { MenuService } from '../../menu.service';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category-list.component.html',
  styleUrls: ['./category-list.component.css']
})
export class CategoryListComponent implements OnInit, OnDestroy {

  categories: Category[] = [];
  activeId = '';

  private sub?: Subscription;

  constructor(
    private menuService: MenuService
  ) {}

  ngOnInit(): void {

    this.categories = this.menuService.getCategories();

    this.sub = this.menuService.activeCategory$
      .subscribe((category: Category) => {
        this.activeId = category.id;
      });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  selectCategory(id: string): void {
    this.menuService.setActiveCategory(id);
  }
}