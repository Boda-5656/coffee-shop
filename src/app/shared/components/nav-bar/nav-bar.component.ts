import { Component, OnInit, OnDestroy } from '@angular/core';
import { UserService } from '../../../core/services/user.service';
import { Router, NavigationEnd } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { Language, LanguageService } from '../../../core/services/language.service';

interface NavItem {
  navSection: string;
  navName: string;
  icon: string;
  adminOnly?: boolean;
}

@Component({
  selector: 'app-nav-bar',
  standalone: false,
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.css']
})
export class NavBarComponent implements OnInit, OnDestroy {

  Navbar: NavItem[] = [
    {
      navSection: '/home',
      navName: 'Home',
      icon: 'fa-house'
    },
    {
      navSection: '/about',
      navName: 'About',
      icon: 'fa-circle-info'
    },
    {
      navSection: '/menu',
      navName: 'Menu',
      icon: 'fa-mug-hot'
    },
    {
      navSection: '/testimonials',
      navName: 'Testimonials',
      icon: 'fa-comments'
    },
    {
      navSection: '/gallery',
      navName: 'Gallery',
      icon: 'fa-images'
    },
    {
      navSection: '/contact',
      navName: 'Contact',
      icon: 'fa-envelope'
    },
    {
      navSection: '/admin/categories',
      navName: 'Menu Manager',
      icon: 'fa-sliders',
      adminOnly: true
    }
  ];

  isMenuOpen = false;
  language: Language = 'en';

  private routerSubscription?: Subscription;
  private languageSubscription?: Subscription;

  constructor(
    private userService: UserService,
    private router: Router,
    public languageService: LanguageService
  ) {}

  ngOnInit(): void {
    this.languageSubscription = this.languageService.language$.subscribe(language => {
      this.language = language;
    });

    this.routerSubscription = this.router.events
      .pipe(
        filter(
          (event): event is NavigationEnd =>
            event instanceof NavigationEnd
        )
      )
      .subscribe(() => {
        this.closeMenu();
      });
  }

  ngOnDestroy(): void {
    this.routerSubscription?.unsubscribe();
    this.languageSubscription?.unsubscribe();

    // Make sure scrolling is restored
    document.body.style.overflow = '';
  }

  // ============================================================
  // TRACK BY
  // ============================================================

  trackBySection(index: number, item: NavItem): string {
    return item.navSection;
  }

  // ============================================================
  // LOGOUT
  // ============================================================

  logout(): void {
    this.userService.logout();

    this.closeMenu();

    this.router.navigate(['/login']);
  }

  // ============================================================
  // SHOW LOGOUT
  // ============================================================

  get showLogout(): boolean {
    return (
      this.userService.isAuthenticated() &&
      this.router.url !== '/login'
    );
  }

  isVisible(item: NavItem): boolean {
    return !item.adminOnly || this.userService.isAdmin();
  }

  navLabel(label: string): string {
    return this.languageService.translate(label);
  }

  toggleLanguage(): void {
    this.languageService.toggleLanguage();
  }

  selectLanguage(language: Language): void {
    this.languageService.setLanguage(language);
  }

  // ============================================================
  // OPEN MENU
  // ============================================================

  toggleMenu(): void {

    this.isMenuOpen = !this.isMenuOpen;

    this.updateBodyScroll();
  }

  // ============================================================
  // CLOSE MENU
  // ============================================================

  closeMenu(): void {

    this.isMenuOpen = false;

    this.updateBodyScroll();
  }

  // ============================================================
  // BODY SCROLL
  // ============================================================

  private updateBodyScroll(): void {

    document.body.style.overflow =
      this.isMenuOpen ? 'hidden' : '';
  }
}