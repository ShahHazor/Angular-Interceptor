import { HttpInterceptorFn } from '@angular/common/http';
import { Router } from '@angular/router';
import { inject } from '@angular/core';

function isTokenExpired(token: string): boolean {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const currentTime = Math.floor(Date.now() / 1000);
    return payload.exp && payload.exp < currentTime;
  } catch {
    return true; // if invalid or no exp field, treat as expired
  }
}

export const interceptorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);

  const authData = localStorage.getItem('authData');

  const userToken = authData ? JSON.parse(authData)?.accessToken : null;

  let clonedReq = req;


  // 🔒 If token exists, check expiry
  if (userToken) {
    console.log("userToken", userToken);
    if (isTokenExpired(userToken)) {
      const userChoice = window.confirm('Your session has expired. Do you want to log in again?');
      if (userChoice) {
        localStorage.removeItem('authData');
        router.navigate(['/contacts']);
        return next(req); // cancel current request
      } else {
        console.warn('User declined re-login.');
        router.navigate(['/login']);
        return next(req);
      }
    } else {
      clonedReq = req.clone({
        setHeaders: { Authorization: `Bearer ${userToken}` },
      });
    }
  } else {
    console.log('🌐 No token applied for:', req.url);
  }

  return next(clonedReq);
};
