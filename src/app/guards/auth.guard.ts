import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authData = localStorage.getItem('authData');

  const userToken = authData ? JSON.parse(authData)?.accessToken : null;

  if (userToken) {
    // ✅ User is logged in
    return true;
  } else {
    // ❌ No token — redirect to login
    alert('You must be logged in to access this page.');
    router.navigate(['/login']);
    return false;
  }
};
