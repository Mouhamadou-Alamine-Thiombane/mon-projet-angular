import { CanActivateChildFn } from '@angular/router';
import { inject } from '@angular/core';
import { SecurityService } from '../services/security.service';

export const isConnectGuard: CanActivateChildFn = (childRoute, state) => {
  let securityService:SecurityService = inject(SecurityService);
  let router = inject(Router);
  if (!securityService.isAuthenticated()) {
    router.navigate(['/public/login']);
    return false;
  } 
    return true;
};
