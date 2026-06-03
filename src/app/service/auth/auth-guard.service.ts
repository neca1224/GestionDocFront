import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from './auth.service';
import { JwtHelperService } from '@auth0/angular-jwt';
import { UserActivityService } from '../userActivityService/user-activity.service';

@Injectable({ providedIn: 'root' })
export class AuthGuardService implements CanActivate {

  constructor(
    private authService: AuthService,
    private jwtHelper: JwtHelperService,
    private router: Router,
    private userActivity: UserActivityService
  ) { }

  canActivate(): boolean {
    const isLogin = this.authService.isLogin();
    const token = this.authService.getJwtToken();
    
    // console.log('[AuthGuard] Verificando acceso a ruta protegida...');

    if (isLogin && token && !this.jwtHelper.isTokenExpired(token)) {
      this.userActivity.startWatching();
      // Si todo está bien, dejamos pasar
      return true;
    } 
    
    // Si algo falla, registramos la causa y redirigimos
    if (!isLogin) {
      console.warn('[AuthGuard] Acceso denegado: No hay sesión activa.');
    } else {
      console.warn('[AuthGuard] Acceso denegado: El token ha expirado.');
    }

    this.authService.deleteInfoSession();
    this.router.navigate(['/login']);
    return false;
  }
}