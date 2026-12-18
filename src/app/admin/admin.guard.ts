import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

const ADMIN_EMAIL = 'admin@cineshelf.local';

export const adminGuard: CanActivateFn = () => {
  const router = inject(Router);
  const session = JSON.parse(localStorage.getItem('cineshelf_session') || 'null');
  return session?.email === ADMIN_EMAIL
    ? true
    : router.createUrlTree(['/admin/login']);
};