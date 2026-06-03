import { Component, HostBinding, OnInit, Renderer2, OnDestroy, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth/auth.service';
import Swal, { SweetAlertIcon } from 'sweetalert2';
import { AuthResponseDTO } from '../dto/auth/auth-response-dto';
import { UserValidationStatusCode } from 'src/app/enum/auth/user-validation-status-code.enum';
import { LoginService } from 'src/app/service/login/login.service';
import { CaptchaComponent } from '../captcha/captcha.component';
import { MessageService } from 'primeng/api';
import { CryptoService } from 'src/app/service/crypto/crypto-service.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  providers: [MessageService],
})
export class LoginComponent implements OnInit, OnDestroy {
  @ViewChild(CaptchaComponent) captchaComponent!: CaptchaComponent;
  @HostBinding('class') class = 'login-box';

  public loginForm: FormGroup;
  public isAuthLoading: boolean = false;
  public spinner: boolean = false;

  constructor(
    private router: Router,
    private renderer: Renderer2,
    private loginService: LoginService,
    private authService: AuthService,
    private messageService: MessageService,
    private cryptoService: CryptoService
  ) {
    this.loginForm = new FormGroup({
      username: new FormControl(null, Validators.required),
      password: new FormControl(null, Validators.required)
    });
    
    // Inicializar política si no existe
    if (!localStorage.getItem('modalPolítica')) {
      localStorage.setItem('modalPolítica', 'false');
    }
  }

  ngOnInit(): void {
    // Escuchar cambios en almacenamiento (para logout en otras pestañas)
    window.addEventListener("storage", this._listener, false);
  }

  ngOnDestroy(): void {
    const element = document.querySelector(".background-image");
    if (element) {
      (element as HTMLElement).style.display = 'none';
    }
    window.removeEventListener("storage", this._listener, false);
  }

  private _listener = () => {
    if (this.authService.isLogin()) {
      this.router.navigate(['/private/bandejas']);
    }
  }

  resetForm(): void {
    this.loginForm.reset();
  }

  private showMessage(type: SweetAlertIcon, title: string, message: string, reload: boolean = false) {
    Swal.fire({
      icon: type,
      title: title,
      html: message,
      confirmButtonColor: '#3085d6'
    }).then((result) => {
      if (result.isConfirmed && reload) {
        window.location.reload();
      }
    });
  }

  /**
   * Funcion principal de Login
   */
  async loginByAuth(): Promise<void> {
    this.isAuthLoading = true;

    // 1. Validaciones previas (Formulario, Captcha, Sesión duplicada)
    if (this.loginForm.invalid) {
      this.isAuthLoading = false;
      this.showMessage('warning', 'DATOS NO VÁLIDOS', 
        'LO SENTIMOS, DEBES COMPLETAR LOS DATOS PARA PODER INICIAR SESIÓN.<br><br>FAVOR VALIDAR.');
      return;
    } 
    
    if (!this.captchaComponent.validateCaptcha(this.captchaComponent.userInput)) {
      this.isAuthLoading = false;
      this.showMessage('warning', 'CAPTCHA NO VÁLIDO', 
        'LO SENTIMOS, EL CAPTCHA ES INCORRECTO. POR FAVOR, INTÉNTALO DE NUEVO.');
      return;
    }

    if (this.authService.isLogin()) {
      this.isAuthLoading = false;
      this.showMessage('warning', 'SESIÓN ACTIVA', 
        'YA EXISTE UNA SESIÓN ACTIVA EN ESTE NAVEGADOR.', true);
      return;
    }

    // 2. Preparar datos
    this.spinner = true;
    const rawUsername = this.loginForm.get('username')?.value.trim().toLowerCase();
    const rawPassword = this.loginForm.get('password')?.value;

    const username = this.cryptoService.encrypt(rawUsername);
    const password = this.cryptoService.encrypt(rawPassword);

    console.log('[LoginComponent] Enviando credenciales encriptadas...');

    // 3. Llamada al Servicio
    this.loginService.AuthUserNameAndPassword({ username, password }).subscribe({
      next: (data: AuthResponseDTO) => {
        this.spinner = false;
        
        // Ahora usamos 'data' directamente, no el localStorage
        if (data && data.statusCode) {
          console.log('[LoginComponent] Respuesta recibida:', data.statusCode);
          this.validateStatusCode(data.statusCode.toString());
        } else {
          // Caso raro: Respuesta 200 pero vacía
          this.handleGenericError();
        }
      },
      error: (err) => {
        console.error('[LoginComponent] Error en petición de Login:', err);
        this.spinner = false;
        this.isAuthLoading = false;
        
        // Si es error de conexión (0) o server (500), el Interceptor ya mostró alert,
        // pero aquí limpiamos el estado del botón.
        if (err.status !== 0 && err.status !== 500) {
           this.handleGenericError();
        }else{
          alert("Señor usuario su IP no cuenta con alcance al servidor por favor, comuníquese con el administrador de infraestructura.");
        }
      }
    });
  }

  /**
   * Maneja los códigos de respuesta del negocio
   */
  private validateStatusCode(statusCode: string): void {
    // Mapeamos los ENUMs si es posible, o usamos los strings directos del backend
    switch (statusCode) {
      case 'OK': // O UserValidationStatusCode.OK si tienes el enum accesible
      case '200':
        console.log('[LoginComponent] Login OK. Redirigiendo...');
        this.router.navigate(['/private/bandejas']);
        break;

      case 'INVALID_PASSWORD':
      case 'INVALID_USER':
        this.showMessage('warning', 'DATOS INCORRECTOS', 
          'EL USUARIO O LA CONTRASEÑA SON INCORRECTAS. POR FAVOR VALIDAR.');
        this.resetSensitiveFields();
        break;

      case 'NOT_ACTIVE_USER':
        this.showMessage('warning', 'USUARIO INACTIVO', 
          'EL USUARIO SE ENCUENTRA INACTIVO Y NO TIENE ACCESO.<br>CONTACTE AL ADMINISTRADOR.');
        this.resetSensitiveFields();
        break;

      case 'NOT_FOUND':
        this.showMessage('error', 'SIN ACCESO', 
          'EL USUARIO NO EXISTE EN EL SISTEMA.<br>CONTACTE AL ADMINISTRADOR.');
        this.resetSensitiveFields();
        break;
        
      case 'INTERNAL_SERVER_ERROR':
        this.showMessage('error', 'ERROR INTERNO', 
          'OCURRIÓ UN ERROR EN EL SERVIDOR. INTENTE MÁS TARDE.');
        this.resetSensitiveFields();
        break;

      default:
        this.handleGenericError();
        break;
    }
  }

  private handleGenericError() {
    this.showMessage('error', 'ERROR DESCONOCIDO', 
      'NO SE PUDO COMPLETAR LA VALIDACIÓN.<br>SI EL ERROR PERSISTE, CONTACTE AL ADMINISTRADOR.');
    this.resetSensitiveFields();
  }

  private resetSensitiveFields() {
    this.loginForm.patchValue({ password: '' });
    this.isAuthLoading = false;
  }
}