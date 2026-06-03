import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ConfirmationService, MegaMenuItem, Message, MessageService } from 'primeng/api';
import { AuthService } from 'src/app/service/auth/auth.service';
import { Router } from '@angular/router';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';
import { DataSharedService } from 'src/app/service/dataShared/data-shared.service';
import { CacheService } from 'src/app/service/cache/cache.service';
import { UserService } from 'src/app/service/user/user.service';
import { UsuariosViewModel } from 'src/app/application/dto/administracionUsuariosDTO/UsuariosViewModel';
import { UserPositionService } from 'src/app/service/userPosition/user-position.service';
import { MilitaryGradeService } from 'src/app/service/militaryGrade/military-grade.service';
import { PositionService } from 'src/app/service/position/position.service';
import { RolService } from 'src/app/service/rol/rol.service';
import { ClassificationService } from 'src/app/service/classification/classification.service';
import { finalize, Subscription } from 'rxjs';
import { Rol } from 'src/app/models/rol/rol.model';
import { MilitaryGrade } from 'src/app/models/militaryGrade/military-grade.model';
import { ClassificationTypesDTO } from 'src/app/application/dto/classificationTypesDTO/classification-types-DTO';
import { StorageService } from 'src/app/service/storage/storage.service';
import { UsuarioRequest } from 'src/app/application/dto/administracionUsuariosDTO/UsuarioRequest';
import { MegamenuActionsService } from 'src/app/service/megaMenuActions/megamenu-actions.service';

@Component({
  selector: 'app-megamenu',
  templateUrl: './megamenu.component.html',
  styleUrls: ['./megamenu.component.css'],
  providers: [MessageService, ConfirmationService],
})
export class MegamenuComponent implements OnInit {

  megaMenuItems: MegaMenuItem[] = [];
  userSessionName: string;
  userSessionRole: string;
  userSessionDep: string;
  userSessionDepSigla: string;
  userSessionId: number;
  isAdminRoute: boolean = false;
  spinner: boolean = false;
  // variable para los mensajes de alerta
  msgs: Message[] = [];
  cargosCombo: any[];
  rolModel: Rol[] = [];
  militaryGradeModel: MilitaryGrade[] = [];
  classificationModel: ClassificationTypesDTO[] = [];
  displayModalUser: boolean = false;
  displayModalSignature: boolean = false;
  image: string = '';

  usuario = new UsuariosViewModel();
  usuarioRequest: UsuarioRequest = new UsuarioRequest();

  private sub!: Subscription;

  constructor(
    private authService: AuthService,
    private router: Router,
    private dataSharedService: DataSharedService,
    private cdr: ChangeDetectorRef,
    private cacheService: CacheService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private userService: UserService,
    private rolService: RolService,
    private positionService: PositionService,
    private militaryGradeService: MilitaryGradeService,
    private classificationService: ClassificationService,
    private userPositionService: UserPositionService,
    private storageService: StorageService,
    private megamenuActionsService: MegamenuActionsService
  ) {

  }

  ngOnInit(): void {
    this.sub = this.megamenuActionsService.infoUser$
      .subscribe(() => {
        this.infoUser();
      });

    this.initialize(UrlPaths.PRIVATE_BANDEJAS, false);
    this.loadData();
  }

  public initialize(urlPaths: string, isInit: boolean = false): void {
    const userInfo = this.authService.getUserInfo();
    if (userInfo) {
      this.userSessionName = userInfo.username || '';
      this.userSessionRole = userInfo.rol?.nombre || '';
      this.userSessionDep = userInfo ? userInfo.dependencia.nombre : '';
      this.userSessionDepSigla = userInfo ? userInfo.dependencia.sigla : '';
      this.userSessionId = userInfo ? userInfo.id : null;

      this.isAdminRoute = urlPaths.includes('/admin');

      this.megaMenuItems = [
        // Sección principal (mainMenuItems)
        {
          label: 'PLANEACIÓN',
          icon: 'pi pi-chart-bar',
          visible: !this.isAdminRoute,
          items: [
            [
              {
                items: [
                  { label: 'ESTADÍSTICAS', command: () => { this.redirectEstadisticas() } },
                  { label: 'NOTIFICACIONES', command: () => { this.redirectHome() } },
                  { label: 'DOCUMENTACIÓN', command: () => { this.redirectDocumentacion() } }
                ]
              }
            ]
          ]
        },
        {
          label: 'PRODUCCIÓN',
          icon: 'pi pi-file',
          visible: !this.isAdminRoute,
          items: [
            [
              {
                items: [
                  { label: 'COMUNICACIONES OFICIALES', command: () => { this.redirectRegistro() } }
                ]
              }
            ]
          ]
        },
        {
          label: 'GESTIÓN Y TRÁMITE',
          icon: 'pi pi-inbox',
          visible: !this.isAdminRoute,
          items: [
            [
              {
                items: [
                  { label: 'GESTIÓN DOCUMENTOS', command: () => { this.redirectBandeja() } },
                  { label: 'BÚSQUEDA DE DOCUMENTOS', command: () => { this.redirectBusqueda() } },
                  { label: 'PLANILLA ENTREGA COMUNICACIONES OFICIALES', command: () => { this.redirectComunicacionesOficiales() } }
                ]
              }
            ]
          ]
        },
        {
          label: 'ORGANIZACIÓN DOCUMENTAL',
          icon: 'pi pi-folder',
          visible: !this.isAdminRoute && (this.userSessionRole != 'Ventanilla'),
          items: [
            [
              {
                items: [
                  { label: 'EXPEDIENTE DOCUMENTAL', command: () => { this.redirectOrganizacionDocumental() } }
                ]
              }
            ]
          ]
        },
        // Sección de administración (adminMenuItems)
        {
          label: 'ADMINISTRACIÓN',
          icon: 'pi pi-cog',
          visible: this.isAdminRoute && (this.userSessionRole === 'Administrador' || this.userSessionRole === 'Administrador Archivo'), // Debes definir esta propiedad según el rol
          items: [
            [
              {
                items: [
                  {
                    label: 'DOCUMENTACIÓN',
                    visible: this.isAdminRoute && (this.userSessionRole === 'Administrador'),
                    command: () => { this.redirectAdministracionDocumentacion() }
                  },
                  {
                    label: 'CARGOS',
                    visible: this.isAdminRoute && (this.userSessionRole === 'Administrador'),
                    command: () => { this.redirectAdministracionCargos() }
                  },
                  {
                    label: 'GRADOS',
                    visible: this.isAdminRoute && (this.userSessionRole === 'Administrador'),
                    command: () => { this.redirectAdministracionGrados() }
                  },
                  {
                    label: 'DEPENDENCIAS',
                    visible: this.isAdminRoute && (this.userSessionRole === 'Administrador' || this.userSessionRole === 'Administrador Archivo'),
                    command: () => { this.redirectAdministracionDependencia() }
                  },
                  {
                    label: 'FLUJO DE TRABAJO',
                    visible: this.isAdminRoute && (this.userSessionRole === 'Administrador'),
                    command: () => { this.redirectFlujoTrabajo() }
                  },
                  {
                    label: 'TRD',
                    visible: this.isAdminRoute && (this.userSessionRole === 'Administrador'),
                    command: () => { this.redirectAdministracionTrd() }
                  },
                  {
                    label: 'USUARIOS',
                    visible: this.isAdminRoute && (this.userSessionRole === 'Administrador' || this.userSessionRole === 'Administrador Archivo'),
                    command: () => { this.redirectAdministracionUsuarios() }
                  }
                ]
              }
            ]
          ]
        },
        {
          label: 'PRODUCCIÓN DOCUMENTAL',
          icon: 'pi pi-file-o',
          visible: this.isAdminRoute && (this.userSessionRole === 'Administrador'),
          items: [
            [
              {
                items: [
                  { label: 'PLANTILLAS', command: () => { this.redirectAdministracionPlantillas() } }
                ]
              }
            ]
          ]
        },
        {
          label: 'DESTINOS EXTERNOS',
          icon: 'pi pi-send',
          visible: this.isAdminRoute && (this.userSessionRole === 'Ventanilla' || this.userSessionRole === 'Administrador' || this.userSessionRole === 'Administrador Archivo'),
          command: () => { this.redirectAdministracionDestExternos() }
        },
        {
          label: 'REFRESCAR CACHE',
          icon: 'pi pi-undo',
          visible: this.isAdminRoute && (this.userSessionRole === 'Administrador' || this.userSessionRole === 'Administrador Archivo'),
          command: () => { this.refreshCache() }
        },
        {
          label: 'TRANSFERENCIA',
          icon: 'pi pi-share-alt',
          visible: false,
          command: () => { this.router.navigate(['/transferencia-archivo/listar']) }
        },
        {
          label: 'CONSULTA ORFEO',
          icon: 'pi pi-search-plus',
          visible: !this.isAdminRoute,
          command: () => { this.redirectBusquedaOrfeo() }
        },
        // Sección de usuario (userInfoItems)
        {
          label: this.userSessionName + ' (' + this.userSessionRole + ')' + ' ' + this.userSessionDepSigla,
          icon: 'pi pi-user',
          styleClass: 'user-menu-item',
          items: [
            [
              {
                items: [
                  {
                    label: 'MI PERFIL',
                    icon: 'pi pi-user',
                    command: () => { this.infoUser() }
                  },
                  {
                    label: 'ADMINISTRACIÓN',
                    icon: 'pi pi-cog',
                    command: () => { this.redirectAdministracion() },
                    visible: (this.userSessionRole === 'Ventanilla' || this.userSessionRole === 'Administrador' || this.userSessionRole === 'Administrador Archivo')
                  },
                  {
                    label: 'CERRAR SESIÓN',
                    icon: 'pi pi-sign-out',
                    command: () => this.logout()
                  }
                ]
              }
            ]
          ]
        }
      ];
      if (isInit) {
        this.router.navigate([urlPaths]);
      }
    }

  }

  redirectHome() {
    this.router.navigate([""]);
  }

  redirectDocumentacion() {
    this.initialize(UrlPaths.PRIVATE_DOCUMENTACION, true);
  }

  redirectBandeja() {
    this.clean();
    this.initialize(UrlPaths.PRIVATE_BANDEJAS, true);
  }

  redirectRegistro() {
    this.clean();
    this.initialize(UrlPaths.PRIVATE_REGISTRO_PATH, true);
  }

  redirectAdministracionUsuarios() {
    this.initialize(UrlPaths.PRIVATE_ADMINISTRACION_USUARIOS, true);
  }

  redirectAdministracionDependencia() {
    this.initialize(UrlPaths.PRIVATE_ADMINISTRACION_DEPENDENCIA, true);
  }

  redirectAdministracionDocumentacion() {
    this.initialize(UrlPaths.PRIVATE_ADMINISTRACION_DOCUMENTACION, true);
  }

  redirectAdministracionTrd() {
    this.initialize(UrlPaths.PRIVATE_ADMINISTRACION_TRD, true);
  }

  redirectAdministracionPlantillas() {
    this.initialize(UrlPaths.PRIVATE_ADMINISTRACION_PLANTILLAS, true);
  }

  redirectFlujoTrabajo() {
    this.initialize(UrlPaths.PRIVATE_ADMINISTRACION_FLUJO_TRABAJO, true);

  }

  redirectAdministracionDestExternos() {
    this.initialize(UrlPaths.PRIVATE_ADMINISTRACION_DESTINOS_EXTERNOS, true);
  }

  redirectBusqueda() {
    this.initialize(UrlPaths.PRIVATE_BUSQUEDA_AVANZADA_PATH, true);
  }

  redirectBusquedaOrfeo() {
    this.initialize(UrlPaths.PRIVATE_BUSQUEDA_AVANZADA_ORFEO_PATH, true);
  }

  redirectComunicacionesOficiales() {
    this.initialize(UrlPaths.PRIVATE_COMUNICACIONES_OFICIALES, true);
  }

  redirectEstadisticas() {
    this.initialize(UrlPaths.PRIVATE_ESTADISTICAS, true);
  }

  redirectOrganizacionDocumental() {
    this.initialize(UrlPaths.PRIVATE_ORGANIZACION_DOCUMENTAL, true);
  }

  redirectConsultarOrfeo() {
    window.open('http://172.22.2.226/', '_blank');
  }

  redirectAdministracionCargos() {
    this.initialize(UrlPaths.PRIVATE_ADMINISTRACION_CARGOS, true);
  }
  redirectAdministracionGrados() {
    this.initialize(UrlPaths.PRIVATE_ADMINISTRACION_GRADOS, true);
  }

  redirectAdministracion() {
    this.initialize(UrlPaths.PRIVATE_ADMINISTRACION_PATH, true);
  }

  refreshCache() {
    this.spinner = true;
    this.cacheService.delete().subscribe(data => {
      if (data) {
        this.spinner = false;
        this.messageService.add({
          severity: 'success',
          summary: 'Correcto',
          detail: 'Se refresco el cache del sistema correctamente.',
        });
      } else {
        this.spinner = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se logro refrescar el cache del sistema.',
        });
      }
    });
  }

  clean() {
    this.dataSharedService.cleanInstanceProcess();
    this.dataSharedService.cleanDocument();
    this.dataSharedService.cleanProcess();
    this.dataSharedService.cleanDocumentData();
    this.dataSharedService.cleanUserAsigned();
  }

  // Cargar toda la informacion adicional del usuario
  loadData() {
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
  //

  // Informacion del usuario que inicio sesion
  infoUser() {
    if (this.userSessionId) {
      this.spinner = true;
      this.userService.getUserByIdMV(this.userSessionId).subscribe(data => {
        this.usuario = data;
        this.loadPositions(data);
      });
    }
  }
  //

  // Metodo para actualizar la info del usuario
  updateUser() {

    this.usuarioRequest.username = this.usuario.username;
    this.usuarioRequest.id = this.usuario.id;
    this.usuarioRequest.nombre = this.usuario.nombre;
    this.usuarioRequest.primerNombre = this.usuario.primerNombre;
    this.usuarioRequest.segundoNombre = this.usuario.segundoNombre;
    this.usuarioRequest.primerApellido = this.usuario.primerApellido;
    this.usuarioRequest.segundoApellido = this.usuario.segundoApellido;
    this.usuarioRequest.telefono = this.usuario.telefono;
    this.usuarioRequest.grado = this.usuario.grado;
    this.usuarioRequest.usuarioSession = this.authService.getUserInfo().id;

    if (this.validateForm(this.usuario)) {
      this.spinner = true;
      this.userService.updateUser(this.usuarioRequest).subscribe({
        next: (response) => {
          if (response == null) {
            this.spinner = false;
            this.displayModalUser = true;
            this.messageService.add({
              severity: 'error',
              summary:
                'No Se Logro Actualizar La Información',
              detail:
                'Si El Error Persiste Contacte A Un Administrador',
              life: 5000,
            });
          } else {
            this.displayModalUser = false;
            this.spinner = false;
            this.messageService.add({
              severity: 'success',
              summary: 'Éxito',
              detail: 'Información Actualizada Con Éxito',
            });
            this.messageService.add({
              severity: response.severity,
              summary: response.summary,
              detail: response.detail,
              life: response.life
            });
          }
        },
        error: (err) => {
          this.spinner = false;
          this.displayModalUser = true;
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No Se Pudo Actualizar La Información',
          });
        },
      });
    }
  }
  //

  // Funcion para validar el formulario
  validateForm(user: UsuariosViewModel): boolean {

    if (user.nombre == null || user.nombre == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite El Nombre Completo',
      });
      return false;
    }

    if (user.primerNombre == null || user.primerNombre == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite El Primer Nombre',
      });
      return false;
    }

    if (user.primerApellido == null || user.primerApellido == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite El Primer Apellido',
      });
      return false;
    }

    if (user.telefono == null || user.telefono == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite El Número De Teléfono',
      });
      return false;
    }

    return true;
  }
  //

  // Ocultar el modal de la firma
  hiddenUploadSignature() {
    this.displayModalSignature = false;
    this.infoUser();
  }
  //

  //Obtener la imagen de la firma
  imageSignature(usuario: UsuariosViewModel) {
    this.spinner = true;
    this.storageService
      .getImage(
        usuario.pathFirma,
        'FILE',
        ' ',
        'Solicitud de firma',
        'Solicitud de firma',
        'Solicitud de firma'
      )
      .subscribe((data) => {
        if (data.documentData != 'AA==') {
          this.image = 'data:image/jpeg;base64,' + data.documentData;
        } else {
          this.spinner = false;
          this.messageService.add({
            severity: 'warn',
            summary: 'No Se Encontro La Firma Del Usuario',
            detail:
              'Por Favor Cargue Una Firma Al Usuario En Formato (.PNG, .png)',
            life: 5000,
          });
        }
      });
  }
  //

  loadPositions(user: UsuariosViewModel) {
    this.userPositionService.getAllByUsuario(user.id).subscribe((data) => {
      this.usuario.cargos = data.map((data) => ({
        id: data.id,
        nombre: data.nombre,
      }));
      if (this.usuario.cargos || this.usuario.cargos.length > 0) {
        this.cargosCombo = [...this.cargosCombo].sort((a, b) => {
          const aSelected = this.usuario.cargos.some(
            (cargo) => cargo.id === a.id
          )
            ? -1
            : 1;
          const bSelected = this.usuario.cargos.some(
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
    if (user.pathFirma) {
      this.imageSignature(user);
    }
  }

  logout() {
    this.authService.deleteInfoSession();
    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 500);
  }
}
