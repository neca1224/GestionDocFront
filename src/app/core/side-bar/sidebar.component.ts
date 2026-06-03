import { Component, EventEmitter, Output, OnInit, Input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthResponseDTO } from 'src/app/application/dto/auth/auth-response-dto';
import { AuthService } from 'src/app/service/auth/auth.service';
import { DataSharedService } from 'src/app/service/dataShared/data-shared.service';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  version = environment.version;
  notTransferencia: number = 0;

  @Output() sidebarVisibleChange = new EventEmitter<boolean>();
  sidebarVisible: boolean = false;
  userInfo: AuthResponseDTO | null;
  @Input() isMenuOpen: boolean = false;

  userSessionName: string;
  userSessionRole: string;
  userSessionDep: string;
  userSessionDepSigla: string;
  adminMenuItems: any[];
  mainMenuItems: any[];
  userInfoItems: any[];

  constructor(
    public router: Router,
    private dataSharedService: DataSharedService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    const userInfo = this.authService.getUserInfo();
    if (userInfo) {
      this.userSessionName = userInfo.username || '';
      this.userSessionRole = userInfo.rol?.nombre || '';
      this.userSessionDep = userInfo ? userInfo.dependencia.nombre : '';
      this.userSessionDepSigla = userInfo ? userInfo.dependencia.sigla : '';


      this.userInfoItems = [

        { label: 'CONSULTA ORFEO', icon: 'pi pi-search-plus', action: () => this.redirectBusquedaOrfeo() },
        {
          label: this.userSessionName + ' (' + this.userSessionRole + ')' + ' ' + this.userSessionDepSigla,
          icon: 'pi pi-user',
          expanded: false,
          items: [
            { label: 'ADMINISTRACIÓN', icon: 'pi pi-cog', action: () => this.redirectAdministracion(), visible: () => ['Ventanilla', 'Administrador', 'Administrador Archivo'].includes(this.userSessionRole) },
            { label: 'CERRAR SESIÓN', icon: 'pi pi-sign-out', action: () => this.logout() }
          ]
        }
      ];

      this.adminMenuItems = [
        {
          label: 'ADMINISTRACIÓN',
          icon: 'pi pi-cog',
          expanded: false,
          hidden: (this.userSessionRole === 'Administrador' || this.userSessionRole === 'Administrador Archivo'),
          items: [
            {
              label: 'DEPENDENCIAS',
              path: UrlPaths.PRIVATE_ADMINISTRACION_DEPENDENCIA,
              action: () => this.redirectAdministracionDependencia()
            },
            {
              label: 'FLUJO DE TRABAJO',
              path: UrlPaths.PRIVATE_ADMINISTRACION_FLUJO_TRABAJO,
              action: () => this.redirectFlujoTrabajo()
            },
            {
              label: 'TRD',
              path: UrlPaths.PRIVATE_ADMINISTRACION_TRD,
              action: () => this.redirectAdministracionTrd()
            },
            {
              label: 'USUARIOS',
              path: UrlPaths.PRIVATE_ADMINISTRACION_USUARIOS,
              action: () => this.redirectAdministracionUsuarios()
            },
            {
              label: 'CARGOS',
              path: UrlPaths.PRIVATE_ADMINISTRACION_CARGOS,
              action: () => this.redirectAdministracionCargos()
            }
          ]
        },
        {
          label: 'PRODUCCIÓN DOCUMENTAL',
          icon: 'pi pi-file-o',
          expanded: false,
          hidden: (this.userSessionRole === 'Administrador' || this.userSessionRole === 'Administrador Archivo'),
          items: [
            {
              label: 'PLANTILLAS',
              path: UrlPaths.PRIVATE_ADMINISTRACION_PLANTILLAS,
              action: () => this.redirectAdministracionPlantillas()
            }
          ]
        },
        {
          label: 'DESTINOS EXTERNOS',
          icon: 'pi pi-send',
          action: () => this.redirectAdministracionDestExternos(),
          hidden: (this.userSessionRole === 'Ventanilla' || this.userSessionRole === 'Administrador' || this.userSessionRole === 'Administrador Archivo')
        },
        {
          label: 'TRANSFERENCIA',
          icon: 'pi pi-share-alt',
          path: '/transferencia-archivo/listar',
          badge: this.notTransferencia > 0 ? this.notTransferencia : null,
          hidden: false
        }
      ];

      this.mainMenuItems = [
        {
          label: 'PLANEACIÓN',
          icon: 'pi pi-chart-bar',
          expanded: false,
          items: [
            { label: 'ESTADÍSTICAS', path: UrlPaths.PRIVATE_ESTADISTICAS, action: () => this.redirectEstadisticas(), visible: () => !this.router.url.includes('/admin') },
            { label: 'NOTIFICACIONES', path: '', action: () => this.redirectHome() },
            { label: 'DOCUMENTACIÓN', path: UrlPaths.PRIVATE_DOCUMENTACION, action: () => this.redirectDocumentacion() }
          ]
        },
        {
          label: 'PRODUCCIÓN',
          icon: 'pi pi-file',
          expanded: false,
          items: [
            { label: 'COMUNICACIONES OFICIALES', path: UrlPaths.PRIVATE_REGISTRO_PATH, action: () => this.redirectRegistro() }
          ]
        },
        {
          label: 'GESTIÓN Y TRÁMITE',
          icon: 'pi pi-inbox',
          expanded: false,
          items: [
            { label: 'GESTIÓN DOCUMENTOS', path: UrlPaths.PRIVATE_BANDEJAS, action: () => this.redirectBandeja() },
            { label: 'BÚSQUEDA', path: UrlPaths.PRIVATE_BUSQUEDA_AVANZADA_PATH, action: () => this.redirectBusqueda() },
            { label: 'PLANILLA ENTREGA COMUNICACIONES OFICIALES', path: UrlPaths.PRIVATE_COMUNICACIONES_OFICIALES, action: () => this.redirectComunicacionesOficiales() }
          ]
        },
        {
          label: 'ORGANIZACIÓN DOCUMENTAL',
          icon: 'pi pi-folder',
          expanded: false,
          items: [
            { label: 'EXPEDIENTE DOCUMENTAL', action: () => this.redirectOrganizacionDocumental() }
          ]
        }
      ];
    }
  }

  toggleSidebar() {
    this.sidebarVisible = !this.sidebarVisible;
    this.sidebarVisibleChange.emit(this.sidebarVisible);
  }

  redirectHome() {
    this.router.navigate([""]);
    this.sidebarVisible = false;
  }

  redirectBandeja() {
    this.clean();
    this.router.navigate([UrlPaths.PRIVATE_BANDEJAS]);
    this.sidebarVisible = false;
  }

  redirectRegistro() {
    this.clean();
    this.router.navigate([UrlPaths.PRIVATE_REGISTRO_PATH]);
    this.sidebarVisible = false;
  }

  redirectAdministracionUsuarios() {
    this.router.navigate([UrlPaths.PRIVATE_ADMINISTRACION_USUARIOS]);
    this.sidebarVisible = false;
  }

  redirectAdministracionDependencia() {
    this.router.navigate([UrlPaths.PRIVATE_ADMINISTRACION_DEPENDENCIA]);
    this.sidebarVisible = false;
  }

  redirectAdministracionTrd() {
    this.router.navigate([UrlPaths.PRIVATE_ADMINISTRACION_TRD]);
    this.sidebarVisible = false;
  }

  redirectAdministracionPlantillas() {
    this.router.navigate([UrlPaths.PRIVATE_ADMINISTRACION_PLANTILLAS]);
    this.sidebarVisible = false;
  }

  redirectFlujoTrabajo() {
    this.router.navigate([UrlPaths.PRIVATE_ADMINISTRACION_FLUJO_TRABAJO]);
    this.sidebarVisible = false;
  }

  redirectAdministracionDestExternos() {
    this.router.navigate([UrlPaths.PRIVATE_ADMINISTRACION_DESTINOS_EXTERNOS]);
    this.sidebarVisible = false;
  }

  redirectBusqueda() {
    this.router.navigate([UrlPaths.PRIVATE_BUSQUEDA_AVANZADA_PATH]);
    this.sidebarVisible = false;
  }

  redirectComunicacionesOficiales() {
    this.router.navigate([UrlPaths.PRIVATE_COMUNICACIONES_OFICIALES]);
    this.sidebarVisible = false;
  }

  redirectEstadisticas() {
    this.router.navigate([UrlPaths.PRIVATE_ESTADISTICAS]);
    this.sidebarVisible = false;
  }

  redirectOrganizacionDocumental() {
    this.router.navigate([UrlPaths.PRIVATE_ORGANIZACION_DOCUMENTAL]);
    this.sidebarVisible = false;
  }

  redirectConsultarOrfeo() {
    this.router.navigate(['http://172.22.2.226/']);
    this.sidebarVisible = false;
  }

  redirectAdministracionCargos() {
    this.router.navigate([UrlPaths.PRIVATE_ADMINISTRACION_CARGOS]);
    this.sidebarVisible = false;
  }

  redirectAdministracion() {
    this.router.navigate([UrlPaths.PRIVATE_ADMINISTRACION_PATH]);
  }

  redirectDocumentacion() {
    this.router.navigate([UrlPaths.PRIVATE_DOCUMENTACION]);
    this.sidebarVisible = false;
  }

  redirectBusquedaOrfeo() {
    this.router.navigate([UrlPaths.PRIVATE_BUSQUEDA_AVANZADA_ORFEO_PATH]);
    this.sidebarVisible = false;
  }

  clean() {
    this.dataSharedService.cleanInstanceProcess();
    this.dataSharedService.cleanDocument();
    this.dataSharedService.cleanProcess();
    this.dataSharedService.cleanDocumentData();
    this.dataSharedService.cleanUserAsigned();
  }

  toggleSubMenu(selectedItem: any) {
    const menuItems = this.isAdminRoute() && this.userSessionRole === 'Administrador'
      ? this.adminMenuItems
      : this.mainMenuItems;

    if (selectedItem.items && selectedItem.items.length) {
      menuItems.forEach(item => {
        if (item !== selectedItem) {
          item.expanded = false;
        }
      });
      selectedItem.expanded = !selectedItem.expanded;
    } else if (selectedItem.action) {
      selectedItem.action();
      this.sidebarVisible = false;
    }
  }

  isAdminRoute(): boolean {
    return this.router.url.includes('/admin');
  }

  public logout() {
    this.authService.deleteInfoSession();
    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 500);
  }
}