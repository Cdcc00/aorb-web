import { Injectable, inject, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { CanActivateFn, Router } from '@angular/router';
import { filter, map, take } from 'rxjs';
import { Auth } from './auth';

@Injectable({ providedIn: 'root' })
export class LoginGate {
  isOpen = signal(false);

  open() {
    this.isOpen.set(true);
  }

  close() {
    this.isOpen.set(false);
  }
}

export const requireLogin: CanActivateFn = () => {
  const auth = inject(Auth);
  const gate = inject(LoginGate);
  const router = inject(Router);

  return toObservable(auth.ready).pipe(
    filter(Boolean),
    take(1),
    map(() => {
      if (auth.isLoggedIn()) return true;
      if (!router.navigated) return router.createUrlTree(['/login']);
      gate.open();
      return false;
    }),
  );
};
