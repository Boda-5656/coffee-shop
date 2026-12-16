import { Injectable } from '@angular/core';

export interface User {
  id: number;
  username: string;
  password: string;
  name: string;
  role: 'owner' | 'manager' | 'staff' | 'cashier' | 'user';
  active: boolean;
  permissions: string[];
}

export type AuthenticatedUser = Omit<User, 'password'>;

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly accountsStorageKey = 'coffeeTeamAccounts';

  private readonly users: User[] = [
    {
      id: 1,
      username: 'Abdullah',
      password: 'Abdallahaiman282010',
      name: 'Abdullah',
      role: 'owner',
      active: true,
      permissions: ['*']
    },
    {
      id: 2,
      username: 'customer',
      password: 'customer123',
      name: 'Coffee Customer',
      role: 'user',
      active: true,
      permissions: []
    },
    {
      id: 3,
      username: 'manager',
      password: 'manager123',
      name: 'Cafe Manager',
      role: 'manager',
      active: true,
      permissions: ['menu.manage', 'orders.manage', 'reports.view', 'staff.view']
    },
    {
      id: 4,
      username: 'barista',
      password: 'barista123',
      name: 'Main Barista',
      role: 'staff',
      active: true,
      permissions: ['orders.view', 'orders.update']
    },
    {
      id: 5,
      username: 'cashier',
      password: 'cashier123',
      name: 'Front Counter Cashier',
      role: 'cashier',
      active: true,
      permissions: ['orders.view', 'orders.update', 'payments.manage']
    }
  ];

  private currentUser: AuthenticatedUser | null = null;

  constructor() {

    const savedAccounts = localStorage.getItem(this.accountsStorageKey);
    if (savedAccounts) {
      try {
        const accounts = JSON.parse(savedAccounts) as User[];
        this.users.push(...accounts.filter(account => !this.users.some(user => user.id === account.id)));
      } catch {
        localStorage.removeItem(this.accountsStorageKey);
      }
    }

    const storedUser =
      localStorage.getItem('currentUser');

    if (storedUser) {

      try {
        const savedUser = JSON.parse(storedUser) as User;
        const { password: _password, ...authenticatedUser } = savedUser;
        this.currentUser = authenticatedUser;
        if ((this.currentUser as unknown as { role: string }).role === 'admin') {
          this.currentUser = { ...this.currentUser, role: 'owner', active: true, permissions: ['*'] };
        }
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));

      } catch {

        localStorage.removeItem('currentUser');

        this.currentUser = null;
      }
    }
  }


  // ==========================================
  // LOGIN
  // ==========================================

  login(
    username: string,
    password: string
  ): boolean {

    const normalizedUsername = username?.trim();
    const normalizedPassword = password?.toString() ?? '';

    const user =
      this.users.find(
        u =>
          (u.username === normalizedUsername || u.role === 'owner' && normalizedUsername === 'Abdallah Ayman') &&
          u.password === normalizedPassword && u.active
      ) ?? this.users.find(
        u => u.username.toLowerCase() === normalizedUsername.toLowerCase() && u.password === normalizedPassword && u.active
      );

    if (!user) {
      const fallbackCashier = this.users.find(u => u.username === 'cashier' && u.password === 'cashier123' && u.active);
      if (normalizedUsername === 'cashier' && normalizedPassword === 'cashier123' && fallbackCashier) {
      const { password: _password, ...authenticatedUser } = fallbackCashier;
      this.currentUser = authenticatedUser;
      localStorage.setItem('currentUser', JSON.stringify(authenticatedUser));
      return true;
      }

      this.currentUser = null;

      localStorage.removeItem(
        'currentUser'
      );

      return false;
    }


    const { password: _password, ...authenticatedUser } = user;
    this.currentUser = authenticatedUser;


    localStorage.setItem(
      'currentUser',
      JSON.stringify(authenticatedUser)
    );


    return true;
  }


  // ==========================================
  // LOGOUT
  // ==========================================

  logout(): void {

    this.currentUser = null;

    localStorage.removeItem(
      'currentUser'
    );

  }


  // ==========================================
  // CHECK LOGIN
  // ==========================================

  isLoggedIn(): boolean {

    return this.currentUser !== null;

  }


  // ==========================================
  // CURRENT USER
  // ==========================================

  getCurrentUser(): AuthenticatedUser | null {

    return this.currentUser;

  }


  // ==========================================
  // USERNAME
  // ==========================================

  getUsername(): string | null {

    return this.currentUser?.username ?? null;

  }


  // ==========================================
  // ADMIN
  // ==========================================

  isAdmin(): boolean {
    return this.currentUser?.role === 'owner' || this.currentUser?.role === 'manager';

  }

  isStaff(): boolean {
    return this.currentUser?.role === 'staff' || this.currentUser?.role === 'cashier';

  }

  isCashier(): boolean {
    return this.currentUser?.role === 'cashier';
  }

  hasPermission(permission: string): boolean {
    const user = this.currentUser;
    return !!user && (user.permissions.includes('*') || user.permissions.includes(permission));
  }

  getUsers(): User[] {
    return this.users.filter(user => user.role !== 'user').map(user => ({ ...user, permissions: [...user.permissions] }));
  }

  isOwner(): boolean {
    return this.currentUser?.role === 'owner';
  }

  addUser(user: Omit<User, 'id'>): User {
    const created: User = { ...user, id: Date.now() };
    this.users.push(created);
    this.saveManagedAccounts();
    return created;
  }

  updateUser(id: number, changes: Pick<User, 'name' | 'username' | 'password' | 'role'>): void {
    const user = this.users.find(entry => entry.id === id && entry.role !== 'owner');
    if (!user) return;

    Object.assign(user, changes, {
      permissions: changes.role === 'manager'
        ? ['menu.manage', 'orders.manage', 'reports.view', 'staff.view']
        : changes.role === 'cashier'
          ? ['orders.view', 'orders.update', 'payments.manage']
          : ['orders.view', 'orders.update']
    });
    this.saveManagedAccounts();
  }

  deactivateUser(id: number): void {
    const user = this.users.find(entry => entry.id === id);
    if (user && user.role !== 'owner') {
      user.active = false;
      this.saveManagedAccounts();
    }
  }

  deleteUser(id: number): void {
    const index = this.users.findIndex(user => user.id === id && user.role !== 'owner');
    if (index >= 0) {
      this.users.splice(index, 1);
      this.saveManagedAccounts();
    }
  }

  private saveManagedAccounts(): void {
    localStorage.setItem(this.accountsStorageKey, JSON.stringify(this.users.filter(user => user.id > 4)));
  }

}