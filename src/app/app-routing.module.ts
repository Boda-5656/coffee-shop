import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Default imports
import HeroSectionComponent from './features/home/hero/hero.component';
import LoginComponent from './features/auth/login/login.component';

// Named imports
import { AboutSectionComponent } from './features/home/about/about-section.component';
import { MenuComponent } from './features/menu/menu.component';
import { TestimonialsSectionComponent } from './features/home/testimonials/testimonials-section.component';
import { GallaryComponent } from './features/home/gallary/gallary.component';
import { ContactSectionComponent } from './features/home/contact/contact-section.component';
import { AdminCategoryListComponent } from './admin/menu/categories/category-list/category-list.component';
import { AdminItemListComponent } from './admin/menu/items/item-list/item-list.component';
import { AuthGuard } from './core/auth/auth.guard';
import { AdminGuard } from './core/auth/admin.guard';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { OrderListComponent } from './admin/orders/order-list/order-list.component';
import { StaffOrdersComponent } from './shared/components/staff/staff-orders.component';
import { CashierDashboardComponent } from './shared/components/cashier/cashier-dashboard.component';
import { StaffGuard } from './core/auth/staff.guard';
import { CashierGuard } from '../app/core/auth/cashier.guard';
import { TeamComponent } from './admin/team/team.component';

const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'login', loadComponent: () => import('./features/auth/login/login.component').then(m => m.default) },
  { path: 'home', component: HeroSectionComponent },
  { path: 'about', component: AboutSectionComponent },
  
  // ⬇️ UPDATED MENU ROUTE WITH CHILD ROUTE FOR CATEGORIES ⬇️
  { 
    path: 'menu', 
    component: MenuComponent,
    children: [
      // This handles URLs like /menu/hot, /menu/burger, etc.
      // It uses the same MenuComponent, but the ActivatedRoute will detect the category
      { path: ':category', component: MenuComponent } 
    ]
  },

  { path: 'testimonials', component: TestimonialsSectionComponent },
  { path: 'gallery', component: GallaryComponent },
  { path: 'contact', component: ContactSectionComponent },
  { path: 'checkout', loadComponent: () => import('./features/checkout/checkout.component').then(m => m.CheckoutComponent) },
  { path: 'admin', redirectTo: 'admin/dashboard', pathMatch: 'full' },
  { path: 'admin/dashboard', component: DashboardComponent, canActivate: [AuthGuard, AdminGuard] },
  { path: 'admin/categories', component: AdminCategoryListComponent, canActivate: [AuthGuard, AdminGuard] },
  { path: 'admin/items', component: AdminItemListComponent, canActivate: [AuthGuard, AdminGuard] },
  { path: 'admin/orders', component: OrderListComponent, canActivate: [AuthGuard, AdminGuard] },
  { path: 'admin/team', component: TeamComponent, canActivate: [AuthGuard, AdminGuard] },
  { path: 'staff/orders', component: StaffOrdersComponent, canActivate: [AuthGuard, StaffGuard] },
  { path: 'cashier', component: CashierDashboardComponent, canActivate: [AuthGuard, CashierGuard] },
  
  // Fallback route
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }