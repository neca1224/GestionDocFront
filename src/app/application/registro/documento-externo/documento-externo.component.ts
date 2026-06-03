import { ExternalDestination } from './../../../models/externalDestination/externalDestination';
import { ExternalDestinationService } from './../../../service/externalDestination/external-destination.service';
import { InstanceProcess } from './../../../models/instanceProcess/instance-process.model';
import { Position } from './../../../models/position/position.model';
import { Trd } from 'src/app/models/trd/trd.model';
import { ClassificationService } from '../../../service/classification/classification.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DataSharedService } from 'src/app/service/dataShared/data-shared.service';
import { Document } from 'src/app/models/document/document.model';
import { Dependence } from 'src/app/models/dependence/dependence.model';
import { DependenceTrd } from 'src/app/models/dependenceTrd/dependenceTrd.model';
import { User } from 'src/app/models/user/user.model';
import { Process } from 'src/app/models/process/process.model';
import { DocumentoRequest } from '../../dto/documento/DocumentoRequest';
import { UserPositionService } from 'src/app/service/userPosition/user-position.service';
import { StorageService } from 'src/app/service/storage/storage.service';
import { ClassificationTypesDTO } from '../../dto/classificationTypesDTO/classification-types-DTO';
import { DocumentObservationsService } from 'src/app/service/documentObservations/document-observations.service';
import { MessageService } from 'primeng/api';
import { DocumentObservations } from 'src/app/models/documentObservations/documentObservations.model';
import { ObservacionesListDataDTO } from '../../dto/observacionesDocDTO/observaciones-list-data-dto';
import { ObservacionSaveDto } from '../../dto/observacionesDocDTO/observacion-save-dto';
import { Classification } from 'src/app/models/classification/classification.model';
import { AuthService } from 'src/app/service/auth/auth.service';

@Component({
  selector: 'app-documento-externo',
  templateUrl: './documento-externo.component.html',
  styleUrls: ['./documento-externo.component.css'],
  providers: [MessageService],
})
export class DocumentoExternoComponent implements OnInit {
  instanceProcess: InstanceProcess = new InstanceProcess();
  documento: Document = new Document();
  documentoRequest: DocumentoRequest = new DocumentoRequest();
  user: User = new User();
  process: Process = new Process();
  treeDependence: boolean = false;
  cargosAsignado: boolean = false;
  isModalOpen: boolean = false;
  treeTrd: boolean = false;
  selectedFile: File | null = null;
  dateCurrent: Date = new Date();
  indicativo: string = '1DE'; // Indicativo para el primer proceso estado con el que se crea un documento interno
  formDisabled: boolean = false;
  externalDestinations: ExternalDestination[] = [];

  documentObservations: DocumentObservations = new DocumentObservations();
  observacionSaveDto: ObservacionSaveDto = new ObservacionSaveDto();
  observations: ObservacionesListDataDTO[] = [];

  data_t: DependenceTrd[] = [];
  data_c: ClassificationTypesDTO[] = [];
  data_up_user_crea: Position[] = [];
  data_up_user_asig: Position[] = [];
  isMin: boolean = window.innerWidth <= 768;

  showObservaciones: boolean = false;
  showTrd: boolean = false;
  spinner: boolean = false;

  isRotated: boolean = false;
  menuIcon: string = '/assets/img/menuDesplegable.svg';

  isLoading = false;

  constructor(
    private router: Router,
    private activateRoute: ActivatedRoute,
    private dataShared: DataSharedService,
    private data_cService: ClassificationService,
    private data_upService: UserPositionService,
    private storageService: StorageService,
    private externalDestService: ExternalDestinationService,
    private documentObservationsService: DocumentObservationsService,
    private messageService: MessageService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.process = this.dataShared.getProcess();
    this.user = this.authService.getUserInfo();
    this.loadData();

    if (localStorage.getItem('instanceDocument')) {
      this.instanceProcess = JSON.parse(
        localStorage.getItem('instanceDocument')
      );
      this.indicativo = this.instanceProcess.procesoEstado.indicativo;
      if (
        this.instanceProcess.procesoEstado.indicativo == '2DE' ||
        this.instanceProcess.procesoEstado.indicativo == '6DE' ||
        this.instanceProcess.procesoEstado.indicativo == '7DE'
      ) {
        this.cargosAsignado = true;
        this.data_upService
          .getAllByUsuario(this.instanceProcess.usuarioCrea.id)
          .subscribe((data) => {
            this.data_up_user_crea = data;
          });
        this.data_upService
          .getAllByUsuario(this.instanceProcess.usuarioAsignado.id)
          .subscribe((data) => {
            this.data_up_user_asig = data;
          });
      }
      if (
        this.indicativo == '1DE' ||
        this.indicativo == '2DE' ||
        this.indicativo == '3DE' ||
        this.indicativo == '6DE' ||
        this.indicativo == '7DE' ||
        this.indicativo == '8DE' ||
        this.indicativo == '9DE' ||
        this.indicativo == '10DE'
      ) {
        this.formDisabled = true;
      }
      if (
        (this.indicativo == '2DE' ||
          this.indicativo == '6DE' ||
          this.indicativo == '7DE' ||
          this.indicativo == '8DE') &&
        this.instanceProcess.usuarioAsignado.username === this.authService.getUserInfo().username
      ) {
        this.showObservaciones = true;
      }

      if (
        this.indicativo == '8DE'||
        this.indicativo == '10DE'
      ) {
        this.showTrd = true;
      }
    }
    if (localStorage.getItem('document')) {

      // Conversion del cargo elabora del Local Storage
      let jsonParse = JSON.parse(localStorage.getItem('document')).cargoElabora;
      if (jsonParse) {
        let cargoElabora: Position = new Position();
        cargoElabora.id = jsonParse.id;
        cargoElabora.nombre = jsonParse.nombre;
        this.documento = JSON.parse(localStorage.getItem('document'));
        this.documento.cargoElabora = cargoElabora;
      }
      //

      if (this.documento.id) {
        this.searchObservations(this.documento.id);
      }
    }
  }

  loadData() {
    /* Consultando los niveles de clasificación */
    this.data_cService.getByClassificationType().subscribe((data) => {
      this.data_c = data;
    });
    /* Consultando los cargos del usuario */
    this.data_upService.getAllByUsuario(this.user.id).subscribe((data) => {
      this.data_up_user_crea = data;
    });

    /* Consultando los destinos externos */
    this.externalDestService.getAll().subscribe((data) => {
      this.externalDestinations = data;
    });

    if (this.documento.id) {
      this.searchObservations(this.documento.id);
    }
  }

  searchObservations(idDoc: number) {
    this.spinner = true;
    /* Consultando todas las observaciones del documento */
    this.documentObservationsService.getByDocument(idDoc).subscribe((data) => {
      this.spinner = false;
      this.observations = data;
    });
  }

  //Dependencias
  showTreeDependence() {
    this.treeDependence = true;
  }

  hiddenTreeDependence() {
    this.treeDependence = false;
  }

  dependenceSelected(dependence: Dependence) {
    this.documento.dependenciaDestino = dependence;
    this.onInputChange(dependence);
  }
  //Dependencias

  //Trd
  showTreeTrd() {
    this.treeTrd = true;
  }

  hiddenTreeTrd() {
    this.treeTrd = false;
  }

  trdSelected(trd: Trd) {
    this.documento.trd = trd;
    this.onInputChange(trd);
  }
  //

  // Cargos y Clasificacion
  onCargoChange(position: Position) {
    this.documento.cargoElabora = position;
    this.onInputChange(this.documento.cargoElabora);
  }

  onClasificacionChange(classification: Classification) {
    this.documento.clasificacion = classification;
    this.onInputChange(this.documento.clasificacion);
  }
  // Cargos y Clasificacion

  //Plantilla
  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      const validExtensions = ['.doc', '.docx'];
      const fileExtension = file.name.split('.').pop();
      this.documento.extension = fileExtension;
      if (validExtensions.includes(`.${fileExtension}`)) {
        this.selectedFile = file;
      } else {
        alert('Por Favor Seleccione Un Archivo De Word (.doc o .docx)');
        this.selectedFile = null;
      }
    }
  }
  //Plantilla

  // Funcion que se ejecuta cuando el valor de algun campo del formulario cambie
  onInputChange(event: any): void {
    if (localStorage.getItem('instanceDocument')) {
      this.dataShared.setInstanceProcess(this.instanceProcess);
    }
    this.dataShared.setDocument(this.documento);
  }
  //

  openModal() {
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

  handleFormValid(isValid: boolean) {
  }

  handleFormValues(values: { why: string; forWhom: string; forWhat: string }) {
    this.storageService
      .getFile(
        this.documento.path,
        'PDF',
        this.documento.dependenciaElabora.sigla,
        "El Usuario Descargo El Documento Por Qué: "+values.why,
        values.forWhom,
        values.forWhat,
        this.documento.radicado != null ? this.documento.id : null
      )
      .subscribe((data) => {
        if (data) {
          // Crear un enlace y hacer clic en él para descargar el archivo
          const link = document.createElement('a');
          link.href = window.URL.createObjectURL(data);
          link.download = 'doc' + new Date().getTime() + '.pdf'; // Nombre del archivo
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } else {
          console.error('Archivo No Valido.');
        }
      });
    this.closeModal(); // Opcional: cerrar modal después de enviar valores
  }

  onSubmitObservation(documentObservations: DocumentObservations) {
    this.documentObservations.documento = this.documento;
    this.spinner = true;
    this.isLoading = true;

    this.observacionSaveDto.cuando = documentObservations.cuando;
    this.observacionSaveDto.documento = documentObservations.documento.id;
    this.observacionSaveDto.observacion = documentObservations.observacion;

    if(this.observacionSaveDto.observacion == null || this.observacionSaveDto.observacion == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos De La Observación Del Documento',
        detail: 'Ingrese La Observación Del Documento',
      });
      this.isLoading = false;
    } else {
      this.documentObservationsService.save(this.observacionSaveDto).subscribe({
      next: () => {
        this.searchObservations(this.documento.id);
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Observacion Registrada Con Exito',
        });
        this.isLoading = false;
        this.documentObservations.observacion = '';
        this.spinner = false;
      },
      error: (error) => {
        this.spinner = false;
        this.isLoading = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'La Observacion No Fue Registrada',
        });
      },
    });
    }
  }
}
