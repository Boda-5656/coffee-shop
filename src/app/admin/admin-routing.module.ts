import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminGuard } from '../core/auth/admin.guard';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AdminCategoryListComponent } from './menu/categories/category-list/category-list.component';
import { AdminItemListComponent } from './menu/items/item-list/item-list.component';
import { OrderListComponent } from './orders/order-list/order-list.component';

export const ADMIN_ROUTES: Routes = [
	{ path: 'dashboard', component: DashboardComponent },
	{ path: 'categories', component: AdminCategoryListComponent },
	{ path: 'items', component: AdminItemListComponent },
	{ path: 'orders', component: OrderListComponent }
];

@NgModule({ imports: [RouterModule.forChild(ADMIN_ROUTES)], exports: [RouterModule] })
export class AdminRoutingModule {}
