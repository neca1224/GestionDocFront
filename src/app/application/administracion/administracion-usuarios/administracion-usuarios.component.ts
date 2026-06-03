import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  ConfirmEventType,
  ConfirmationService,
  Message,
  MessageService,
} from 'primeng/api';

import { User } from 'src/app/models/user/user.model';
import { UserService } from 'src/app/service/user/user.service';
import { RolService } from 'src/app/service/rol/rol.service';
import { PositionService } from 'src/app/service/position/position.service';
import { ClassificationService } from 'src/app/service/classification/classification.service';
import { Rol } from 'src/app/models/rol/rol.model';
import { Position } from 'src/app/models/position/position.model';
import { Dependence } from 'src/app/models/dependence/dependence.model';
import { MilitaryGrade } from 'src/app/models/militaryGrade/military-grade.model';
import { MilitaryGradeService } from 'src/app/service/militaryGrade/military-grade.service';
import { UserPositionService } from 'src/app/service/userPosition/user-position.service';
import { UserPositionDTO } from '../../dto/userPositionsDTO/user-positions-DTO';
import { ClassificationTypesDTO } from '../../dto/classificationTypesDTO/classification-types-DTO';
import { UserRequest } from '../../dto/user/UserRequest';
import { finalize, forkJoin } from 'rxjs';
import { StorageService } from 'src/app/service/storage/storage.service';
import { LoginService } from 'src/app/service/login/login.service';
import { UsuariosList } from '../../dto/administracionUsuariosDTO/UsuariosList';
import { UsuariosViewModel } from '../../dto/administracionUsuariosDTO/UsuariosViewModel';
import { UsuarioRequest } from '../../dto/administracionUsuariosDTO/UsuarioRequest';
import { UtilService } from 'src/app/service/util/util.service';
import { AuthService } from 'src/app/service/auth/auth.service';
import { CryptoService } from 'src/app/service/crypto/crypto-service.service';
import { UserInfoResponseDTO } from '../../dto/auth/user-info-response-dto';

@Component({
  selector: 'app-administracion-usuarios',
  templateUrl: './administracion-usuarios.component.html',
  styleUrls: ['./administracion-usuarios.component.css'],
  providers: [MessageService, ConfirmationService],
})
export class AdministracionUsuariosComponent implements OnInit {
  // variables para los titulos
  pageTitle = 'ADMINISTRACIÓN DE USUARIOS';
  modalTittle = '';
  displayModalUser: boolean;
  displayModalConfirmation: boolean;
  treeDependence: boolean = false;
  userTable: UsuariosList;

  // variables para un objeto vacio
  user: User = new User();
  userRequest: UserRequest = new UserRequest();
  position: Position = new Position();
  userPosition: UserPositionDTO = new UserPositionDTO();
  usuariosVM: UsuariosViewModel = new UsuariosViewModel();
  usuarioRequest: UsuarioRequest = new UsuarioRequest();
  dependencia: Dependence = new Dependence();

  // variable para el objeto del usuario
  userModel: User[] = [];
  rolModel: Rol[] = [];
  positionModel: Position[] = [];
  userPositions: Position[] = [];
  militaryGradeModel: MilitaryGrade[] = [];
  classificationModel: ClassificationTypesDTO[] = [];
  userPositionss: any[];
  userModelTable: UsuariosList[] = [];
  cargosCombo: any[];

  // variable para los mensajes de alerta
  msgs: Message[] = [];

  spinner: boolean = false;

  userInfo: UserInfoResponseDTO | null;
  userSessionRole: string;
  disableInputsAdmin: boolean = true;

  constructor(
    private userService: UserService,
    private rolService: RolService,
    private positionService: PositionService,
    private militaryGradeService: MilitaryGradeService,
    private classificationService: ClassificationService,
    private userPositionService: UserPositionService,
    public router: Router,
    private storageService: StorageService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private loginService: LoginService,
    private util: UtilService,
    private authService: AuthService,
    private cryptoService: CryptoService,
  ) {
    if (this.userInfo !== null) {
      this.userInfo = authService.getUserInfo();
      this.userSessionRole = this.userInfo.rol ? this.userInfo.rol.nombre : '';
    }
  }

  ngOnInit(): void {
    if (this.userSessionRole == 'Administrador') {
      this.disableInputsAdmin = false;
    }
    this.spinner = true;
    this.loadData();
  }

  get blockedFields(): boolean {
    return this.disableInputsAdmin && this.modalTittle === 'EDITAR USUARIO';
  }

  loadData() {
    this.userService
      .getAllUsers()
      .subscribe((data) => {
        this.userModelTable = data;
        this.spinner = false;
      });

    this.rolService.getAll().subscribe((response) => {
      this.rolModel = response;
    });

    this.militaryGradeService.getAllActive().subscribe((response) => {
      this.militaryGradeModel = response;
    });

    this.positionService.getAll().subscribe((response) => {
      this.cargosCombo = response.map((data) => ({
        id: data.id,
        nombre: data.nombre,
      }));
    });

    this.classificationService
      .getByClassificationType()
      .pipe(finalize(() => (this.spinner = false)))
      .subscribe((response) => {
        this.classificationModel = response;
      });
  }

  loadPositions(user: UsuariosList) {
    this.userPositionService.getAllByUsuario(user.id).subscribe((data) => {
      this.usuariosVM.cargos = data.map((data) => ({
        id: data.id,
        nombre: data.nombre,
      }));
      if (this.usuariosVM.cargos || this.usuariosVM.cargos.length > 0) {
        this.cargosCombo = [...this.cargosCombo].sort((a, b) => {
          const aSelected = this.usuariosVM.cargos.some(
            (cargo) => cargo.id === a.id
          )
            ? -1
            : 1;
          const bSelected = this.usuariosVM.cargos.some(
            (cargo) => cargo.id === b.id
          )
            ? -1
            : 1;
          return aSelected - bSelected;
        });
      }
      this.spinner = false;
      this.displayModalUser = true;
    });
  }

  /**
   * Metodo para crear un nuevo usuario
   */
  newUser() {
    this.usuariosVM = new UsuariosViewModel();
    this.usuariosVM.estado = true;
    this.displayModalUser = true;
    this.modalTittle = 'CREAR USUARIO';
  }

  /**
   * Metodo para editar un usuario
   * @param user
   */
  editUser(userTable: UsuariosList) {
    this.spinner = true;
    this.usuariosVM = new UsuariosViewModel();
    this.displayModalUser = true;

    this.userService.getUserByIdMV(userTable.id).subscribe((data) => {
      this.usuariosVM = data;
      this.loadPositions(userTable);
    });
    this.modalTittle = 'EDITAR USUARIO';
  }

  /**
   * Metodo para realizar el guardado y edicion hacia el backend
   */
  onSubmit() {
    this.userPosition.cargos = this.userPositions;
    this.userPosition.usuario = this.user;
    this.userRequest.usuario = this.user;

    this.usuarioRequest.id = this.usuariosVM.id;
    this.usuarioRequest.username = this.usuariosVM.username;
    this.usuarioRequest.estado = this.usuariosVM.estado;

    this.usuarioRequest.nombre = this.usuariosVM.nombre;
    this.usuarioRequest.primerNombre = this.usuariosVM.primerNombre;
    this.usuarioRequest.segundoNombre = this.usuariosVM.segundoNombre;
    this.usuarioRequest.primerApellido = this.usuariosVM.primerApellido;
    this.usuarioRequest.segundoApellido = this.usuariosVM.segundoApellido;

    this.usuarioRequest.email = this.usuariosVM.email;
    this.usuarioRequest.documento = this.usuariosVM.documento;
    this.usuarioRequest.telefono = this.usuariosVM.telefono;
    this.usuarioRequest.rol = this.usuariosVM.rol;
    this.usuarioRequest.grado = this.usuariosVM.grado;
    this.usuarioRequest.dependencia = this.usuariosVM.dependencia;
    this.usuarioRequest.clasificacion = this.usuariosVM.clasificacion;
    this.usuarioRequest.cargos = this.usuariosVM.cargos;
    this.usuarioRequest.typeFirma = this.usuariosVM.typeFirma;

    this.usuarioRequest.usuarioSession = this.authService.getUserInfo().id;

    if (this.modalTittle == 'CREAR USUARIO') {
      if (this.validateForm(this.usuariosVM)) {
        this.displayModalUser = false;
        this.spinner = true;
        forkJoin({
          request: this.userService.saveUser(this.usuarioRequest),
        })
          .subscribe({
            next: ({ request }) => {
              if (request.response) {
                this.spinner = false;
                this.messageService.add({
                  severity: 'success',
                  summary: 'Éxito',
                  detail: 'Usuario Creado Con Éxito',
                });
                this.messageService.add({
                  severity: request.severity,
                  summary: request.summary,
                  detail: request.detail,
                  life: request.life
                });
                this.loadData();
              } else {
                this.spinner = false;
                this.displayModalUser = true;
                this.messageService.add({
                  severity: 'error',
                  summary: 'Error',
                  detail: 'No Se Logro Crear El Usuario',
                });
              }
            },
            error: (err) => {
              this.spinner = false;
              this.displayModalUser = true;
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail:
                  'EL Usuario Ya Se Encuentra Creado En El Sistema',
              });
            },
          });
      }
    } else {
      if (this.validateForm(this.usuariosVM)) {
        this.spinner = true;
        this.usuarioRequest.username =
          this.usuarioRequest.username.toLowerCase();
        this.usuarioRequest.nombre = this.usuarioRequest.nombre.toUpperCase();
        this.usuarioRequest.email = this.usuarioRequest.email.toLowerCase();
        this.userService.updateUser(this.usuarioRequest).subscribe({
            next: (response) => {
              if (response == null) {
                this.spinner = false;
                this.displayModalUser = true;
                this.displayModalConfirmation = false;
                this.messageService.add({
                  severity: 'warn',
                  summary:
                    'No Se Puede Desactivar Un Usuario Jefe Jefe Encargado!',
                  detail:
                    'Verifica Que El Usuario No Sea Jefe O Jefe Encargado',
                  life: 10000,
                });
              } else {
                this.displayModalUser = false;
                this.displayModalConfirmation = false;
                this.spinner = false;
                this.messageService.add({
                  severity: 'success',
                  summary: 'Éxito',
                  detail: 'Usuario Actualizado Con Éxito',
                });
                this.messageService.add({
                  severity: response.severity,
                  summary: response.summary,
                  detail: response.detail,
                  life: response.life
                });
                this.loadData();
              }
            },
            error: (err) => {
              this.spinner = false;
              this.displayModalUser = true;
              this.displayModalConfirmation = false;
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: 'No Se Pudo Actualizar El Usuario',
              });
            },
          });
      }
    }
  }

  /**
   * Metodo para eliminar un usuario
   * @param userObject objecto del usuario a eliminar
   */
  deleteUser(userObject: User) {
    this.confirmationService.confirm({
      message: `Está Seguro Que Desea Eliminar El Usuario ${userObject.nombre} ?`,
      header: 'CONFIRMACIÓN DE BORRADO',
      icon: 'pi pi-info-circle',
      accept: () => {
        this.spinner = true;
        this.userService.deleteUser(userObject).subscribe({
          next: (response) => {
            this.spinner = false;
            this.messageService.add({
              severity: 'success',
              summary: 'Confirmed',
              detail: 'Registro Eliminado',
            });
            this.loadData();
          },
          error: (err) => {
            this.spinner = false;
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No Se Pudo Eliminar El Usuario',
            });
          },
        });
      },
      reject: (type) => {
        switch (type) {
          case ConfirmEventType.REJECT:
            this.messageService.add({
              severity: 'error',
              summary: 'Rechazado',
              detail: 'Has Rechazado',
            });
            break;
          case ConfirmEventType.CANCEL:
            this.messageService.add({
              severity: 'warn',
              summary: 'Cancelado',
              detail: 'Has Cancelado',
            });
            break;
        }
      },
    });
  }

  /**
   * Metodos para mostrar y ocultar el arbol de dependencias
   */
  showTreeDependence() {
    this.treeDependence = true;
  }

  hiddenTreeDependence() {
    this.treeDependence = false;
  }

  dependenceSelected(dependence: Dependence) {
    this.usuariosVM.dependencia = dependence.id;
    this.usuariosVM.dependenciaLabel = dependence.nombre;
  }

  // Funcion para validar el formulario
  validateForm(user: UsuariosViewModel): boolean {
    if (user.username == null || user.username == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite El Usuario',
      });
      return false;
    }

    if (user.nombre == null || user.nombre == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite El Nombre Completo Del Usuario',
      });
      return false;
    }

    if (user.primerNombre == null || user.primerNombre == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite El Primer Nombre Del Usuario',
      });
      return false;
    }

    if (user.primerApellido == null || user.primerApellido == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite El Primer Apellido Del Usuario',
      });
      return false;
    }

    if (user.email == null || user.email == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite El Correo Electrónico Del Usuario',
      });
      return false;
    }

    if (user.documento == null || user.documento == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite El Número De Documento Del Usuario',
      });
      return false;
    }

    if (user.telefono == null || user.telefono == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite El Número De Teléfono Del Usuario',
      });
      return false;
    }

    if (user.rol == null || user.rol == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Seleccione El Rol Del Usuario',
      });
      return false;
    }

    if (user.grado == null || user.grado == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Seleccione El Grado Del Usuario',
      });
      return false;
    }

    if (user.dependencia == null || user.dependencia == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Seleccione La Dependencia Del Usuario',
      });
      return false;
    }

    if (user.clasificacion == null || user.clasificacion == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Seleccione La Clasificación Del Usuario',
      });
      return false;
    }

    if (!user.cargos) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Seleccione Los Cargos Del Usuario',
      });
      return false;
    }

    return true;
  }
  //

  resetPassword(user: User) {
    this.confirmationService.confirm({
      target: event.target as EventTarget,
      message:
        'Esta Seguro De Restablecer La Contraseña Del Usuario: ' +
        user.username +
        '?',
      header: 'RESTABLECER LA CONTRASEÑA DEL USUARIO',
      rejectVisible: true,
      closeOnEscape: true,
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Restablecer',
      rejectLabel: 'Cancelar',
      accept: () => {
        this.spinner = true;
        this.loginService.ForgotPassword(user.id).subscribe({
          next: () => {
            this.spinner = false;
            this.messageService.add({
              severity: 'success',
              summary: 'Éxito',
              detail: 'La Contraseña Ha Sido Restablecida Correctamente',
            });
          },
          error: (error) => {
            this.spinner = false;
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No Se Logro Restablecer La Contraseña',
            });
          },
        });
      },
      reject: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Cancelado',
          detail: 'Restablecimiento De Contraseña Cancelado!',
          life: 3000,
        });
      },
    });
  }
}
