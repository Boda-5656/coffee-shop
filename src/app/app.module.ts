import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { NavBarComponent } from './shared/components/nav-bar/nav-bar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { AboutSectionComponent } from './features/home/about/about-section.component';
import { MenuComponent } from './features/menu/menu.component'; 
import { GallaryComponent } from './features/home/gallary/gallary.component';
import { TestimonialsSectionComponent } from './features/home/testimonials/testimonials-section.component';
import { BasketComponent } from './features/basket/basket.component';
import HeroSectionComponent from './features/home/hero/hero.component';
import { ContactSectionComponent } from './features/home/contact/contact-section.component';
import { AdminCategoryListComponent } from './admin/menu/categories/category-list/category-list.component';
import { AdminItemListComponent } from './admin/menu/items/item-list/item-list.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { OrderListComponent } from './admin/orders/order-list/order-list.component';
import { StaffOrdersComponent } from './shared/components/staff/staff-orders.component';
import { CashierDashboardComponent } from './shared/components/cashier/cashier-dashboard.component';
import { TeamComponent } from './admin/team/team.component';

@NgModule({
  declarations: [
    AppComponent,
    NavBarComponent, // ✅ وضعها هنا لأنها standalone: false
    FooterComponent,  // ✅ وضعها هنا
    AboutSectionComponent,
    GallaryComponent,
    TestimonialsSectionComponent,
    BasketComponent,
    AdminCategoryListComponent,
    AdminItemListComponent,
    DashboardComponent,
    OrderListComponent,
    StaffOrdersComponent,
    CashierDashboardComponent,
    TeamComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    MenuComponent, // ✅ MenuComponent فقط هو الذي يبقى هنا لأنه standalone: true
    HeroSectionComponent,
    ContactSectionComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}