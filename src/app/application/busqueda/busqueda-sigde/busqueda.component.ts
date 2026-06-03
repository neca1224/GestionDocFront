import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { finalize } from 'rxjs'; // Importante para el spinner

// PrimeNG
import { Message, MessageService, ConfirmationService } from 'primeng/api';

// Models & DTOs
import { Dependence } from 'src/app/models/dependence/dependence.model';
import { InstanceProcess } from 'src/app/models/instanceProcess/instance-process.model';
import { User } from 'src/app/models/user/user.model';
import { BusquedaAvanzada } from '../../dto/documento/BusquedaAvanzada';
import { ObservacionesListDataDTO } from '../../dto/observacionesDocDTO/observaciones-list-data-dto';
import { AuthResponseDTO } from '../../dto/auth/auth-response-dto';
import { UserInfoResponseDTO } from '../../dto/auth/user-info-response-dto';

// Services
import { DocumentoService } from 'src/app/service/documento/documento.service';
import { InstanceProcessService } from 'src/app/service/instanceProcess/instance-process.service';
import { UserService } from 'src/app/service/user/user.service';
import { DataSharedService } from 'src/app/service/dataShared/data-shared.service';
import { DocumentObservationsService } from 'src/app/service/documentObservations/document-observations.service';
import { AuthService } from 'src/app/service/auth/auth.service';

// Utils
import { UrlPaths } from 'src/app/shared/util/UrlPaths';
import { Document } from 'src/app/models/document/document.model';

@Component({
  selector: 'app-busqueda',
  templateUrl: './busqueda.component.html',
  styleUrls: ['./busqueda.component.css'],
  providers: [MessageService, ConfirmationService],
})
export class BusquedaComponent implements OnInit {
  pageTitle: string = 'BÚSQUEDA DE DOCUMENTOS';

  procesoInstanciaModel: InstanceProcess[] = [];
  userModel: User[] = [];
  observations: ObservacionesListDataDTO[] = [];
  msgs: Message[] = [];

  busquedaAvanzada: BusquedaAvanzada = new BusquedaAvanzada();
  userSelected: User = new User();

  displayModalUser: boolean = false; // Inicializar en false explícitamente es buena práctica
  displayModalObservations: boolean = false;
  userSelectedInModal: string = '';
  showInputDialog: boolean = false;
  treeDependence: boolean = false;

  spinner: boolean = false;

  // CORRECCIÓN: Inicializar explícitamente para evitar errores de tipo
  userInfo: UserInfoResponseDTO | null = null;
  userSessionRolId: number = 1;
  userSessionClaId: number = 1;

  constructor(
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private userService: UserService,
    private instanceProcessService: InstanceProcessService,
    private documentService: DocumentoService,
    private dataShared: DataSharedService,
    private router: Router,
    private documentObservationsService: DocumentObservationsService,
    private authService: AuthService,
  ) {
    // CORRECCIÓN LÓGICA: Primero obtenemos la info, luego validamos
    this.userInfo = this.authService.getUserInfo();

    if (this.userInfo) {
      this.userSessionRolId = this.userInfo.rol ? this.userInfo.rol.id : 1;
      this.userSessionClaId = this.userInfo.clasificacion ? this.userInfo.clasificacion.id : 1;
    }
  }

  ngOnInit(): void {
    this.spinner = true;
    this.loadData();
  }

  loadData() {
    this.userService.getAll()
      .pipe(finalize(() => (this.spinner = false)))
      .subscribe({
        next: (response) => this.userModel = response,
        error: (err) => console.error('Error cargando usuarios', err) // Buena práctica manejar error
      });
  }

  /**
   * Metodo optimizado para abrir el documento
   */
  view(instanceProcess: InstanceProcess) {
    this.spinner = true;

    this.documentService.validatePreview(instanceProcess.documento)
      .pipe(finalize(() => this.spinner = false)) // El spinner se apaga siempre aquí
      .subscribe((data) => {

        // Verificamos permisos
        const tienePermisos = data;

        // Validamos si el usuario tiene permisos para ver el documento o si la clasificación del documento lo permite
        console.log("validate: ", this.validateView(instanceProcess.documento))
        if (this.validateView(instanceProcess.documento) || tienePermisos) {
          // Lógica común extraída (DRY)
          this.dataShared.setInstanceProcess(instanceProcess);
          this.dataShared.setDocument(instanceProcess.documento);

          let rutaDestino = '';

          switch (instanceProcess.proceso.indicativo) {
            case "1": // RADICACION DE SALIDA
              rutaDestino = UrlPaths.PRIVATE_REGISTRO_DOCUMENTO_EXTERNO;
              break;
            case "2": // RADICACION DE ENTRADA
              rutaDestino = UrlPaths.PRIVATE_REGISTRO_DOCUMENTO_ENTRANTE;
              break;
            case "3": // RADICACION INTERNA
              rutaDestino = UrlPaths.PRIVATE_REGISTRO_DOCUMENTO;
              break;
            case "4": // RADICACION DE ACTOS ADMINISTRATIVOS
              rutaDestino = UrlPaths.PRIVATE_REGISTRO_DOCUMENTO_ACTA;
              break;
            case "5": // RADICACION DE DOCUMENTOS FISICOS
              rutaDestino = UrlPaths.PRIVATE_REGISTRO_DOCUMENTO_INTERNO_MAN;
              break;
            default:
              this.messageService.add({ severity: 'warn', summary: 'Alerta', detail: 'Tipo de proceso no reconocido' });
              return;
          }
          this.router.navigate([rutaDestino]);
        } else {
          this.messageService.add({
            severity: 'warn',
            summary: 'No Autorizado',
            detail: 'El Usuario No Cuenta Con Los Suficientes Permisos Para Visualizar El Documento'
          });
        }
      });
  }

  validateView(documento: Document): boolean {
    if(documento.clasificacion?.id == null){
      return false;
    }

    switch (this.userSessionClaId) {
      case 7:
        // Puede ver todo - publica reservada
        return true;
      case 3:
        // puede ver todo exepto publica reservada - publica clasificada
        if (documento.clasificacion?.id != 7) {
          return true;
        }
        break;
      case 6:
        // puede ver todo excepto publica reservada y publica clasificada - ultrasecreto
        if (documento.clasificacion?.id != 7 && documento.clasificacion?.id != 3) {
          return true;
        }
        break;
      case 5:
        // puede ver todo excepto publica reservada y publica clasificada y ultrasecreto - secreto
        if (documento.clasificacion?.id != 7 && documento.clasificacion?.id != 3 && documento.clasificacion?.id != 6) {
          return true;
        }
        break;
      case 4:
        // puede ver todo excepto publica reservada y publica clasificada y ultrasecreto y secreto - confidencial
        if (documento.clasificacion?.id != 7 && documento.clasificacion?.id != 3 && documento.clasificacion?.id != 6 && documento.clasificacion?.id != 5) {
          return true;
        }
        break;
      case 2:
        // puede ver todo excepto publica reservada y publica clasificada y ultrasecreto y secreto y confidencial - restringido
        if (documento.clasificacion?.id != 7 && documento.clasificacion?.id != 3 && documento.clasificacion?.id != 6 && documento.clasificacion?.id != 5 && documento.clasificacion?.id != 4) {
          return true;
        }
        break;
      case 1:
        // puede ver todo excepto publica reservada y publica clasificada y ultrasecreto y secreto y confidencial y restringido
        if (documento.clasificacion?.id != 7 && documento.clasificacion?.id != 3 && documento.clasificacion?.id != 6 && documento.clasificacion?.id != 5 && documento.clasificacion?.id != 4 && documento.clasificacion?.id != 2) {
          return true;
        }
        break;
      default:
        return false;
    }

    return false;
  }

  // ... Dependencias ...
  showTreeDependence() { this.treeDependence = true; }
  hiddenTreeDependence() { this.treeDependence = false; }
  dependenceSelected(dependence: Dependence) { this.busquedaAvanzada.depDestino = dependence; }
  // ... Fin Dependencias ...

  userSelectedModal(user: User) {
    if (this.userSelectedInModal == 'usuarioElabora') {
      this.busquedaAvanzada.elabora = user;
    }
    this.displayModalUser = false;
  }

  showModalUser(event: string) {
    this.displayModalUser = true;
    this.userSelectedInModal = event;
    if (this.userSelectedInModal == 'usuarioElabora') {
      this.userSelected = this.busquedaAvanzada.elabora;
    }
  }

  search() {
    this.procesoInstanciaModel = [];

    // Validación simplificada
    const ba = this.busquedaAvanzada;
    const isValid = ba.asunto || ba.depDestino || ba.elabora || (ba.fechaInicio && ba.fechaFinal) || ba.radicado;

    if (isValid) {
      // CORRECCIÓN: Evitar mutar el objeto original del usuario si se necesita después.
      // Si el backend necesita estos campos nulos, creamos una copia o lo manejamos así (asumiendo lógica de negocio)
      if (this.busquedaAvanzada.elabora) {
        // Nota: Esto altera el objeto en memoria. Asegúrate que esto es lo que quieres.
        this.busquedaAvanzada.elabora.rol = null;
        this.busquedaAvanzada.elabora.clasificacion = null;
        this.busquedaAvanzada.elabora.grado = null;
      }

      if (this.busquedaAvanzada.radicado) {
        this.busquedaAvanzada.radicado = this.busquedaAvanzada.radicado.trim();
      }

      this.spinner = true;

      this.instanceProcessService
        .busquedaAvanzada(this.busquedaAvanzada)
        .pipe(finalize(() => this.spinner = false)) // CORRECCIÓN: Finalize asegura que el spinner se apague incluso si falla
        .subscribe({
          next: (data) => {
            this.messageService.add({
              severity: 'success',
              summary: 'Éxito',
              detail: 'Busqueda Realizada Con Éxito',
            });
            this.procesoInstanciaModel = data;
          },
          error: (err) => {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error al realizar la búsqueda' });
          }
        });
    } else {
      // Opcional: Avisar al usuario que debe llenar algún campo
      this.messageService.add({ severity: 'info', summary: 'Información', detail: 'Ingrese al menos un criterio de búsqueda' });
    }
  }

  clearField(field: keyof BusquedaAvanzada | string) { // Typing un poco más seguro
    // @ts-ignore: Acceso dinámico a propiedades
    if (this.busquedaAvanzada[field]) {
      // @ts-ignore
      this.busquedaAvanzada[field] = null;
    }
  }

  historicalObservations(idDoc: number) {
    this.spinner = true;
    this.documentObservationsService.getByDocument(idDoc)
      .pipe(finalize(() => this.spinner = false)) // CORRECCIÓN: Finalize aquí también
      .subscribe({
        next: (data) => {
          if (data && data.length > 0) { // Validación extra de null
            this.displayModalObservations = true;
            this.observations = data;
          } else {
            this.messageService.add({
              severity: 'warn', summary: 'Advertencia',
              detail: 'El Documento No Tiene Observaciones'
            });
          }
        },
        error: () => {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar las observaciones' });
        }
      });
  }
}