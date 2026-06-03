import { Injectable, NgZone } from '@angular/core';
import jwtDecode from 'jwt-decode';
import { Router } from '@angular/router';
import { UserValidationStatusCode } from 'src/app/enum/auth/user-validation-status-code.enum';
import { Observable, tap } from 'rxjs';
import { UpdateTokenResponse } from 'src/app/application/dto/auth/updateTokenResponse';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserActivityService {

  private activityTimeout: any;
  private tokenCheckInterval: any;
  
  // Rastrear última actividad
  private lastActivityTimestamp: number = Date.now();

  // =================CONFIGURACIÓN DE TIEMPOS=================
  // 1. Muerte súbita: 30 minutos sin tocar nada -> Logout forzoso
  private readonly MAX_INACTIVITY_TIME_MS = 30 * 60 * 1000; 
  
  // 2. ¿Cuándo pedir token nuevo?: Cuando falten 3 minutos (180s)
  private readonly TOKEN_REFRESH_THRESHOLD_SECONDS = 180; 

  // 3. Frecuencia del chequeo: Cada 1 minuto
  private readonly CHECK_INTERVAL_MS = 60000; 

  // 4. Regla de Oro: Si el usuario lleva inactivo más de 15 min, 
  //    NO le damos token nuevo, aunque falte poco para vencer.
  private readonly MAX_IDLE_TIME_FOR_REFRESH_MS = 15 * 60 * 1000; 
  // ==========================================================

  private isWatching = false;

  // Binding para poder remover el listener correctamente y evitar fugas de memoria
  private readonly boundResetTimer = this.resetInactivityTimer.bind(this);

  constructor(
    private http: HttpClient,
    private router: Router,
    private ngZone: NgZone
  ) { 
    console.log('[UserActivity] Servicio instanciado.');
  }

  startWatching() {
    if (this.isWatching) {
      console.warn('[UserActivity] El monitoreo ya estaba activo. Se omite solicitud.');
      return;
    }
    
    this.isWatching = true;
    this.lastActivityTimestamp = Date.now();
    
    console.log("%c[UserActivity] >>> INICIANDO MONITOREO <<<", "color: green; font-weight: bold;");
    console.log(`[UserActivity] Configuración: 
      - Logout por inactividad: ${this.MAX_INACTIVITY_TIME_MS / 60000} min
      - Refresh si faltan: ${this.TOKEN_REFRESH_THRESHOLD_SECONDS} seg
      - Inactividad máxima permitida para refresh: ${this.MAX_IDLE_TIME_FOR_REFRESH_MS / 60000} min`
    );

    this.startInactivityListener();
    this.startTokenCheck();
  }

  stopWatching() {
    this.isWatching = false;
    console.log("%c[UserActivity] >>> DETENIENDO MONITOREO <<<", "color: red; font-weight: bold;");
    
    if (this.tokenCheckInterval) {
      clearInterval(this.tokenCheckInterval);
      console.log('[UserActivity] Intervalo de chequeo de token limpiado.');
    }
    if (this.activityTimeout) {
      clearTimeout(this.activityTimeout);
      console.log('[UserActivity] Timeout de inactividad limpiado.');
    }

    this.removeEventListeners();
  }

  // ==========================================
  // LÓGICA DE INACTIVIDAD (DOM EVENTS)
  // ==========================================

  private startInactivityListener() {
    this.resetInactivityTimer();
    console.log("[UserActivity] Listeners del DOM agregados (click, move, keydown, etc).");
    
    this.ngZone.runOutsideAngular(() => {
      ['click', 'mousemove', 'keydown', 'scroll', 'touchstart'].forEach(event => {
        window.addEventListener(event, this.boundResetTimer);
      });
    });
  }

  private removeEventListeners() {
    console.log("[UserActivity] Removiendo listeners del DOM...");
    ['click', 'mousemove', 'keydown', 'scroll', 'touchstart'].forEach(event => {
      window.removeEventListener(event, this.boundResetTimer);
    });
  }

  private resetInactivityTimer() {
    // NOTA: No ponemos console.log aquí porque se ejecuta cientos de veces 
    // al mover el mouse y saturaría la consola.
    
    this.lastActivityTimestamp = Date.now();

    if (this.activityTimeout) clearTimeout(this.activityTimeout);

    this.activityTimeout = setTimeout(() => {
      this.ngZone.run(() => {
        console.warn(`[UserActivity] 🛑 SE CUMPLIÓ EL TIEMPO MÁXIMO (${this.MAX_INACTIVITY_TIME_MS/1000}s) SIN ACTIVIDAD.`);
        this.handleInactivityLogout();
      });
    }, this.MAX_INACTIVITY_TIME_MS);
  }

  private handleInactivityLogout() {
    console.warn("[UserActivity] Ejecutando Logout por inactividad física (Teclado/Mouse).");
    this.logout();
  }

  // ==========================================
  // LÓGICA DE TOKEN (EL CEREBRO DEL REFRESH)
  // ==========================================

  private startTokenCheck() {
    // Chequeo inicial
    this.checkTokenValidity();

    this.tokenCheckInterval = setInterval(() => {
      this.checkTokenValidity();
    }, this.CHECK_INTERVAL_MS);
  }

  private checkTokenValidity() {
    const token = this.getJwtToken();

    if (!token) {
      console.error('[UserActivity] ⚠️ No se encontró token en Storage durante el chequeo.');
      // this.stopWatching(); // Opcional
      return;
    }

    try {
      const decoded: any = jwtDecode(token);
      const exp = decoded.exp;
      const nowUnix = Math.floor(Date.now() / 1000);
      const secondsLeft = exp - nowUnix;
      
      // Calculamos cuánto tiempo lleva el usuario "quieto"
      const idleTimeMs = Date.now() - this.lastActivityTimestamp;
      const idleTimeSec = Math.floor(idleTimeMs / 1000);
      
      // Log Agrupado para limpieza visual
      console.groupCollapsed(`[UserActivity] ⏱️ Chequeo periódico: Faltan ${secondsLeft}s para expirar`);
      console.log(`Estado actual:
        - Token Expira en:    ${secondsLeft} segundos
        - Umbral para Refresh: ${this.TOKEN_REFRESH_THRESHOLD_SECONDS} segundos
        - Tiempo Inactivo:    ${idleTimeSec} segundos
        - Máx Inactivo permitido: ${this.MAX_IDLE_TIME_FOR_REFRESH_MS / 1000} segundos`
      );

      // CASO 1: Token YA expirado
      if (secondsLeft <= 0) {
        console.error('❌ [DECISIÓN] El token ya expiró. Forzando salida.');
        console.groupEnd();
        this.logout();
        return;
      }

      // CASO 2: Entramos en zona de renovación (ej. faltan menos de 3 min)
      if (secondsLeft <= this.TOKEN_REFRESH_THRESHOLD_SECONDS) {
        console.warn('⚠️ [ALERTA] El token está próximo a vencer. Evaluando actividad...');

        // CASO 2.A: Usuario activo recientemente
        if (idleTimeMs < this.MAX_IDLE_TIME_FOR_REFRESH_MS) {
          console.info('✅ [DECISIÓN] Usuario ACTIVO. Solicitando renovación de token...');
          this.updateJwtToken();
        } 
        // CASO 2.B: Usuario inactivo mucho tiempo (ej. se fue a comer)
        else {
          console.warn('⛔ [DECISIÓN] Usuario INACTIVO por mucho tiempo. NO se renovará el token.');
          console.log('El sistema dejará que el token muera naturalmente o cerrará sesión en el próximo tick.');
          this.logout();
        }
      } else {
        console.log('ℹ️ [DECISIÓN] Token saludable. No se requiere acción.');
      }
      
      console.groupEnd();

    } catch (e) {
      console.error('[UserActivity] Error crítico decodificando el token:', e);
      this.logout();
    }
  }

  private logout() {
    console.log('[UserActivity] Iniciando secuencia de Logout...');
    this.stopWatching();
    this.deleteInfoSession();
    this.router.navigate(['/login']);
  }

  public getJwtToken(): string | null {
    return sessionStorage.getItem('_ctxSession') || null;
  }

  public deleteInfoSession(): void {
    console.log('[UserActivity] Limpiando Storage y Nonce.');
    localStorage.clear();
    sessionStorage.clear();
  }

  public updateJwtToken(): void {
    const jwt = this.getJwtToken();

    if (jwt != null) {
      console.log('[UserActivity] 📡 Enviando petición HTTP de Refresh Token...');
      
      this.refreshToken(jwt).subscribe({
        next: (res) => {
          if (res && res.statusCode === UserValidationStatusCode.OK && res.token) {
            console.log('%c[UserActivity] ✅ Token renovado exitosamente.', "color: blue; font-weight: bold;");
          } else {
            console.error('[UserActivity] ❌ El backend respondió, pero sin token válido.');
            this.logoutAndRedirect();
          }
        },
        error: (err) => {
          console.error('[UserActivity] ❌ Error de red al renovar token:', err);
          this.logoutAndRedirect();
        }
      });
    } else {
      console.warn('[UserActivity] No hay token para renovar.');
      this.logoutAndRedirect();
    }
  }

  private logoutAndRedirect() {
    this.deleteInfoSession();
    this.router.navigate(['/login']);
  }

  public refreshToken(token: string): Observable<UpdateTokenResponse> {
    return this.http.post<UpdateTokenResponse>(UrlPaths.API_REFRESH_TOKEN, { token: token }).pipe(
      tap(res => {
        if (res && res.statusCode === UserValidationStatusCode.OK && res.token) {
          console.log('[UserActivity] Guardando nuevo token en SessionStorage.');
          sessionStorage.setItem('_ctxSession', res.token);
        }
      })
    );
  }
}