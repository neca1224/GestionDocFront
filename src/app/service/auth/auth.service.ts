import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { UtilService } from '../util/util.service';
import { CryptoService } from '../crypto/crypto-service.service';
import { UserInfoResponseDTO } from 'src/app/application/dto/auth/user-info-response-dto';
import { LoginService } from '../login/login.service';
import { UserValidationStatusCode } from 'src/app/enum/auth/user-validation-status-code.enum';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    private util: UtilService,
    private cryptoService: CryptoService,
    private router: Router,
    private loginService: LoginService,
  ) { }

  /**
   * Obtiene el Token JWT de la sesión actual.
   */
  public getJwtToken(): string | null {
    return sessionStorage.getItem('_ctxSession') || null;
  }

  /**
   * Obtiene y desencripta la información del usuario logueado.
   */
  public getUserInfo(): UserInfoResponseDTO | null {
    const userInfo = sessionStorage.getItem('_appContext');
    if (userInfo) {
      try {
        const decryptUser = this.cryptoService.decrypt(userInfo);
        return JSON.parse(decryptUser);
      } catch (e) {
        console.error('[AuthService] Error crítico desencriptando datos de usuario:', e);
        // Si los datos están corruptos, es mejor asumir que no hay usuario válido
        return null;
      }
    }
    return null;
  }

  /**
   * Cierra la sesión, limpia todo el almacenamiento y redirige.
   */
  public deleteInfoSession(): void {
    console.warn("[AuthService] Ejecutando cierre de sesión (Logout)...");
    //this.userActivity.stopWatching();
    localStorage.clear();
    sessionStorage.clear();
  }

  /**
   * Intenta renovar el token llamando al backend.
   * Si falla, expulsa al usuario al Login.
   */
  public updateJwtToken(): void {
    const jwt = this.getJwtToken();
    
    if (jwt != null) {
      // console.log('[AuthService] Ejecutando petición de renovación de token...');
      
      this.loginService.RefreshToken(jwt).subscribe({
        next: (res) => {
          // Validamos que la respuesta sea exitosa y traiga token
          if (res && res.statusCode === UserValidationStatusCode.OK && res.token) {
            console.log('[AuthService] Token renovado correctamente.');
            // Nota: El LoginService ya actualiza el sessionStorage en su 'tap', 
            // así que no necesitamos hacerlo aquí de nuevo.
          } else {
            console.error('[AuthService] El backend rechazó la renovación del token. Cerrando sesión.');
            this.logoutAndRedirect();
          }
        },
        error: (err) => {
          console.error('[AuthService] Error de comunicación al renovar token:', err);
          this.logoutAndRedirect();
        }
      });
    } else {
      console.warn('[AuthService] Se intentó renovar token pero no existe sesión previa.');
      this.logoutAndRedirect();
    }
  }

  /**
   * Verifica si existe una sesión "activa" (basado en la existencia del token).
   */
  public isLogin(): boolean {
    return !!this.getJwtToken();
  }

  /**
   * Método auxiliar privado para forzar salida
   */
  private logoutAndRedirect() {
    this.deleteInfoSession();
    this.router.navigate(['/login']);
  }

}