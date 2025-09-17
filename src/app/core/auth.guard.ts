import { Injectable, Inject } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(@Inject(AuthService) private authService: AuthService, private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): boolean {
    const expectedRoles = route.data['roles'];

    if (this.authService.isLoggedIn) {
      if (expectedRoles && expectedRoles.some((role: string) => this.authService.hasRole(role))) {
        return true;
      } else {
        // Redirect to a dashboard or access denied page
        this.router.navigate(['/']);
        return false;
      }
    }

    this.router.navigate(['/login']);
    return false;
  }
}