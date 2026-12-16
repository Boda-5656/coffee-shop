import { Component, OnInit } from '@angular/core';
import { Category } from '../../../../shared/models/category.model';
import { MenuService } from '../../../../features/menu/menu.service';
import { AuthService } from '../../../../core/auth/auth.service';

@Component({
	selector: 'app-admin-category-list',
	standalone: false,
	templateUrl: './category-list.component.html',
	styleUrls: ['./category-list.component.css', '../../../admin-mobile.css']
})
export class AdminCategoryListComponent implements OnInit {
	categories: Category[] = [];
	newCategoryName = '';
	showAddForm = false;

	constructor(private menuService: MenuService, public authService: AuthService) {}

	ngOnInit(): void { this.refreshCategories(); }

	addCategory(): void {
		if (this.menuService.addCategory(this.newCategoryName)) {
			this.newCategoryName = '';
			this.showAddForm = false;
			this.refreshCategories();
		}
	}

	deleteCategory(category: Category): void {
		if (confirm(`Delete ${category.name} and all its items?`)) {
			this.menuService.removeCategory(category.id);
			this.refreshCategories();
		}
	}

	private refreshCategories(): void { this.categories = [...this.menuService.getCategories()]; }
}
