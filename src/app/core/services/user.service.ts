import { Injectable } from '@angular/core';
import { AuthService } from '../auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private loggedInUser: string | null = null;


  // ==========================================
  // CONSTRUCTOR
  // ==========================================

  constructor(
    private auth: AuthService
  ) {

    const storedUser =
      localStorage.getItem('loggedInUser');

    if (storedUser) {

      this.loggedInUser =
        storedUser;

    }

  }


  // ==========================================
  // LOGIN
  // ==========================================

  login(
    username: string,
    password: string
  ): boolean {

    const success =
      this.auth.login(
        username,
        password
      );


    if (success) {

      const currentUser =
        this.auth.getCurrentUser();


      this.loggedInUser =
        currentUser?.username ?? null;


      if (this.loggedInUser) {

        localStorage.setItem(
          'loggedInUser',
          this.loggedInUser
        );

      }


      return true;
    }


    this.loggedInUser = null;


    localStorage.removeItem(
      'loggedInUser'
    );


    return false;
  }


  // ==========================================
  // LOGOUT
  // ==========================================

  logout(): void {

    this.auth.logout();

    this.loggedInUser = null;

    localStorage.removeItem(
      'loggedInUser'
    );

  }


  // ==========================================
  // GET LOGGED USER
  // ==========================================

  getLoggedInUser(): string | null {

    return this.loggedInUser;

  }


  // ==========================================
  // AUTHENTICATED
  // ==========================================

  isAuthenticated(): boolean {

    return (
      this.auth.isLoggedIn() ||
      this.loggedInUser !== null
    );

  }


  // ==========================================
  // ADMIN
  // ==========================================

  isAdmin(): boolean {

    return this.auth.isAdmin();

  }

}