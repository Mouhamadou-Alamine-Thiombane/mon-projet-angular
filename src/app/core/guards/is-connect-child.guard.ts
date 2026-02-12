import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { SecurityService } from '../services/security.service';

export const isConnectChildGuard: CanActivateFn = (route, state) => {
  let securityService:SecurityService = inject(SecurityService);
  let router = inject(Router);
  if (!securityService.isAuthenticated()) {
    router.navigate(['/public/login']);
    return false;
  } 
    return true;
};
