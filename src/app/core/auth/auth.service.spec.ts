import { AuthService } from './auth.service';

describe('AuthService', () => {
  beforeEach(() => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('coffeeTeamAccounts');
  });

  it('does not save a user password in the current-session record', () => {
    const authService = new AuthService();
    authService.addUser({
      username: 'test-staff',
      password: 'test-password',
      name: 'Test Staff',
      role: 'staff',
      active: true,
      permissions: ['orders.view']
    });

    expect(authService.login('test-staff', 'test-password')).toBeTrue();
    expect(JSON.parse(localStorage.getItem('currentUser') || '{}').password).toBeUndefined();
  });
});
