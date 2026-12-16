import { Component, OnInit } from '@angular/core';
import { Category } from '../../../../shared/models/category.model';
import { MenuItem } from '../../../../shared/models/menu-item.model';
import { MenuService } from '../../../../features/menu/menu.service';
import { ToastService } from '../../../../core/services/toast.service';
import { AuthService } from '../../../../core/auth/auth.service';

@Component({
	selector: 'app-admin-item-list',
	standalone: false,
	templateUrl: './item-list.component.html',
	styleUrls: ['./item-list.component.css', '../../../admin-mobile.css']
})
export class AdminItemListComponent implements OnInit {
	categories: Category[] = [];
	selectedCategoryId = '';
	newItem = { name: '', price: 0, description: '', image: '', discountPercent: 0, available: true };
	showAddForm = false;
	formError = '';

	constructor(private menuService: MenuService, private toastService: ToastService, public authService: AuthService) {}

	ngOnInit(): void {
		this.refreshCategories();
		this.selectedCategoryId = this.categories[0]?.id || '';
	}

	get activeCategory(): Category | null {
		return this.categories.find(category => category.id === this.selectedCategoryId) || null;
	}

	selectCategory(categoryId: string): void {
		this.selectedCategoryId = categoryId;
		this.showAddForm = false;
		this.formError = '';
	}

	addItem(): void {
		const name = this.newItem.name.trim();
		const price = Number(this.newItem.price);
		if (!this.selectedCategoryId) {
			this.formError = 'Choose a category first.';
			return;
		}
		if (!name) {
			this.formError = 'Enter an item name.';
			return;
		}
		if (!Number.isFinite(price) || price <= 0) {
			this.formError = 'Enter a price greater than zero.';
			return;
		}

		const created = this.menuService.addItem(this.selectedCategoryId, {
			...this.newItem,
			name,
			price,
			image: this.newItem.image || 'assets/images/Classic_Espresso.jpg'
		});
		if (!created) {
			this.formError = 'The item could not be saved.';
			return;
		}

		this.newItem = { name: '', price: 0, description: '', image: '', discountPercent: 0, available: true };
		this.showAddForm = false;
		this.formError = '';
		this.refreshCategories();
		this.toastService.show(`${created.name} added to ${this.activeCategory?.name || 'the menu'}`);
	}

	toggleAvailability(item: MenuItem, category: Category): void {
		this.menuService.updateItem(category.id, item.id, { available: item.available === false });
		this.refreshCategories();
	}

	deleteItem(item: MenuItem, category: Category): void {
		this.menuService.removeItem(category.id, item.id);
		this.refreshCategories();
	}

	trackByItemId(index: number, item: MenuItem): string { return item.id; }

	private refreshCategories(): void { this.categories = [...this.menuService.getCategories()]; }
}
