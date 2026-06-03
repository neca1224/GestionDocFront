import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, switchMap, tap } from 'rxjs/operators'; // Importante importar map
import { UrlPaths } from 'src/app/shared/util/UrlPaths';
import { AuthResponseDTO } from 'src/app/application/dto/auth/auth-response-dto';
import { UpdateTokenResponse } from 'src/app/application/dto/auth/updateTokenResponse';
import { UserValidationStatusCode } from 'src/app/enum/auth/user-validation-status-code.enum';
import { CryptoService } from '../crypto/crypto-service.service';
import { UserActivityService } from '../userActivityService/user-activity.service';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  constructor(
    private http: HttpClient,
    private cryptoService: CryptoService,
    private userActivity: UserActivityService
  ) { }

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };

  /**
   * Metodo para iniciar sesión.
   * Flujo: Login -> Guardar SessionStorage -> Vincular Nonce -> Retornar respuesta al componente.
   */
  AuthUserNameAndPassword(creds: { username: string; password: string }): Observable<AuthResponseDTO> {
    console.log('[LoginService] Iniciando autenticación para:', creds.username);

    return this.http.post<AuthResponseDTO>(UrlPaths.API_AUTH, creds, this.httpOptions).pipe(
      // 1. Efecto secundario: Guardar datos si el login fue exitoso
      tap(res => {
        if (res.statusCode === UserValidationStatusCode.OK) {
          console.log('[LoginService] Respuesta OK del backend. Procesando sesión...');

          // Guardar Token
          if (res.token) {
            sessionStorage.setItem('_ctxSession', res.token);
          } else {
            console.error("[LoginService] [ERROR]: El backend respondió OK pero no envió token.");
          }

          // Guardar User Info Encriptada
          if (res.userInfo) {
            try {
              const encryptedInfo = this.cryptoService.encrypt(JSON.stringify(res.userInfo));
              sessionStorage.setItem('_appContext', encryptedInfo);
            } catch (e) {
              console.error("[LoginService] Error encriptando user info:", e);
            }
          }
        }
        
        // Guardar status code para referencia (opcional)
        localStorage.setItem("_statusCode", res.statusCode.toString());
      }),
      
      // 2. Encadenar la petición de Bind Nonce (Solo si el login no falló en el servidor)
      switchMap((authResponse) => {
        if (authResponse.statusCode === UserValidationStatusCode.OK) {
          console.log('[LoginService] Vinculando Nonce (Pestaña) con Token (Sesión)...');
          
          // Llamamos al endpoint de bind. El interceptor pondrá los headers automáticamente.
          return this.http.post<void>(UrlPaths.API_BIND_NONCE, {}).pipe(
            // IMPORTANTE: Mapeamos de nuevo a authResponse para que el componente reciba los datos del login
            // y no "void" o null.
            map(() => {
              console.log('[LoginService] Bind exitoso. Retornando respuesta de login.');
              return authResponse;
            })
          );
        } else {
          // Si el login falló (ej. clave mal), no hacemos bind y pasamos la respuesta de error directo
          return [authResponse]; 
        }
      })
    );
  }

  /**
   * Metodo para actualizar el token de seguridad.
   */
  public RefreshToken(token: string): Observable<UpdateTokenResponse> {
    console.log('[LoginService] Solicitando Refresh Token...');
    
    return this.http.post<UpdateTokenResponse>(UrlPaths.API_REFRESH_TOKEN, { token: token }).pipe(
      tap(res => {
        if (res && res.statusCode === UserValidationStatusCode.OK && res.token) {
          console.log('[LoginService] Token actualizado en Storage.');
          sessionStorage.setItem('_ctxSession', res.token);
        } else {
          console.warn('[LoginService] Falló el refresco de token en el backend.');
        }
      })
    );
  }

  /**
   * Metodo para recuperar la contraseña
   */
  public ForgotPassword(id: number) {
    const options = {
      params: new HttpParams().set('id', id),
    };
    return this.http.get<any>(UrlPaths.API_FORGOT_PASSWORD, options);
  }
}