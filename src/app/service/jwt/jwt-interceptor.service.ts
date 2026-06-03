import { Injectable } from '@angular/core';
import { AuthService } from '../auth/auth.service';
import { 
  HttpEvent, 
  HttpHandler, 
  HttpInterceptor, 
  HttpRequest, 
  HttpErrorResponse 
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';

@Injectable()
export class JwtInterceptorService implements HttpInterceptor {

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    let request = req;
    const headers: { [k: string]: string } = {};

    // 1. INYECCIÓN DE CREDENCIALES
    if (this.authService.isLogin()) {
      const jwt = this.authService.getJwtToken();
      if (jwt) headers['Authorization'] = 'Bearer ' + jwt;

      request = req.clone({ setHeaders: headers });
    }

    // 2. MANEJO DE LA RESPUESTA
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        
        console.error(`[Interceptor] Error HTTP ${error.status} en petición a: ${request.url}`);

        // CASO A: Errores de Infraestructura (0 o 500)
        if (error.status === 0 || error.status === 500) {
          // alert("Tu dirección IP no tiene alcance..."); // (Opcional: tu alert personalizado)
        }

        // CASO B: Sesión Inválida (401 Unauthorized O 403 Forbidden)
        // Spring Security a veces devuelve 403 cuando el token expira y pasas a ser "Anonymous".
        if ((error.status === 401 || error.status === 403) && !request.url.includes('/auth')) {
          console.warn('[Interceptor] Sesión inválida detectada (401/403). Cerrando sesión...');
          
          this.authService.deleteInfoSession(); // Limpia storage
          this.router.navigate(['/login']);     // Redirige al login
        }

        return throwError(() => error);
      })
    );
  }
}