export interface User {
  id: string;
  username: string;
  password: string;
  name?: string;
  email?: string;
  role: 'admin' | 'manager' | 'staff' | 'cashier' | 'user';
}
