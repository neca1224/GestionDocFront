import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
import { AuthService } from './auth.service';
import { UserActivityService } from '../userActivityService/user-activity.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuardLoginService {

  constructor(
    private router: Router,
    private authService: AuthService,
    private jwtHelper: JwtHelperService,
    private userActivity: UserActivityService
  ) { }

  canActivate(): boolean {
    const isLogin = this.authService.isLogin();
    const token = this.authService.getJwtToken();

    console.log('[AuthGuardLogin] Verificando estado de sesión para acceso al Login...');

    // Verificamos si hay token y si NO ha expirado
    if (isLogin && token && !this.jwtHelper.isTokenExpired(token)) {
      console.log('[AuthGuardLogin] Usuario ya autenticado y token vigente. Redirigiendo a /private/bandejas');
      this.userActivity.startWatching();
      this.router.navigate(["/private/bandejas"]);
      return false; // Bloquea el acceso a la página de login
    } 
    
    // Si no hay sesión o el token expiró
    else {
      if (token && this.jwtHelper.isTokenExpired(token)) {
        console.warn('[AuthGuardLogin] Se detectó un token expirado. Limpiando sesión antes de mostrar Login.');
      } else {
        console.log('[AuthGuardLogin] No hay sesión activa. Permitiendo acceso al Login.');
      }

      this.userActivity.stopWatching();
      // Aseguramos que la sesión esté limpia para un nuevo intento
      this.authService.deleteInfoSession();
      return true; // Permite ver la página de login
    }
  }
}