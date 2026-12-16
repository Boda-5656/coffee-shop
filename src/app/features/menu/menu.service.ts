import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Category, CATEGORIES, MenuItem } from './menu.data';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private readonly storageKey = 'coffeeMenuCatalog';
  private categoriesSubject = new BehaviorSubject<Category[]>(this.loadCategories());
  private activeCategorySubject = new BehaviorSubject<Category>(this.categoriesSubject.value[0]);
  private isMenuOpenSubject = new BehaviorSubject<boolean>(false);

  activeCategory$: Observable<Category> = this.activeCategorySubject.asObservable();
  categories$: Observable<Category[]> = this.categoriesSubject.asObservable();
  isMenuOpen$: Observable<boolean> = this.isMenuOpenSubject.asObservable();

  getCategories(): Category[] {
    return this.categoriesSubject.value;
  }

  addCategory(name: string, icon = 'fa-mug-hot'): Category | null {
    const trimmedName = name.trim();
    if (!trimmedName) return null;

    const category: Category = {
      id: `category-${Date.now()}`,
      name: trimmedName,
      icon,
      data: []
    };
    this.setCategories([...this.categoriesSubject.value, category]);
    return category;
  }

  removeCategory(id: string): void {
    const categories = this.categoriesSubject.value.filter(category => category.id !== id);
    this.setCategories(categories);
    if (this.activeCategorySubject.value?.id === id) {
      this.activeCategorySubject.next(categories[0] ?? null as unknown as Category);
    }
  }

  addItem(categoryId: string, item: Omit<MenuItem, 'id'>): MenuItem | null {
    const category = this.categoriesSubject.value.find(entry => entry.id === categoryId);
    if (!category || !item.name.trim()) return null;

    const menuItem: MenuItem = {
      ...item,
      id: `item-${Date.now()}`,
      name: item.name.trim(),
      categoryId,
      available: item.available !== false,
      discountPercent: item.discountPercent || 0,
      displayPrice: item.displayPrice || `${item.price} L.E`
    };
    this.setCategories(this.categoriesSubject.value.map(entry => entry.id === categoryId ? { ...entry, data: [...entry.data, menuItem] } : entry));
    return menuItem;
  }

  removeItem(categoryId: string, itemId: string): void {
    this.setCategories(this.categoriesSubject.value.map(category => category.id === categoryId ? { ...category, data: category.data.filter(item => item.id !== itemId) } : category));
  }

  updateItem(categoryId: string, itemId: string, changes: Partial<MenuItem>): void {
    this.setCategories(this.categoriesSubject.value.map(category => category.id === categoryId ? {
      ...category,
      data: category.data.map(item => item.id === itemId ? { ...item, ...changes } : item)
    } : category));
  }

  setActiveCategory(id: string): void {
    const category = this.categoriesSubject.value.find(cat => cat.id === id);
    if (category) {
      this.activeCategorySubject.next(category);
    }
  }

  private setCategories(categories: Category[]): void {
    this.categoriesSubject.next(categories);
    localStorage.setItem(this.storageKey, JSON.stringify(categories));
    const active = categories.find(category => category.id === this.activeCategorySubject.value?.id) || categories[0];
    if (active) this.activeCategorySubject.next(active);
  }

  private loadCategories(): Category[] {
    try {
      const saved = localStorage.getItem(this.storageKey);
      return saved ? JSON.parse(saved) as Category[] : CATEGORIES.map(category => ({ ...category, data: [...category.data] }));
    } catch {
      return CATEGORIES.map(category => ({ ...category, data: [...category.data] }));
    }
  }

  openMenu(): void {
    this.isMenuOpenSubject.next(true);
  }

  closeMenu(): void {
    this.isMenuOpenSubject.next(false);
  }
}