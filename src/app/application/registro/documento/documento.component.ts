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
import { DocumentObservations } from 'src/app/models/documentObservations/documentObservations.model';
import { DocumentObservationsService } from 'src/app/service/documentObservations/document-observations.service';
import { MessageService } from 'primeng/api';
import { ObservacionesListDataDTO } from '../../dto/observacionesDocDTO/observaciones-list-data-dto';
import { ObservacionSaveDto } from '../../dto/observacionesDocDTO/observacion-save-dto';
import { AuthService } from 'src/app/service/auth/auth.service';
import { Classification } from 'src/app/models/classification/classification.model';
import { DocumentoService } from 'src/app/service/documento/documento.service';

@Component({
  selector: 'app-documento',
  templateUrl: './documento.component.html',
  styleUrls: ['./documento.component.css'],
  providers: [MessageService],
})
export class DocumentoComponent implements OnInit {
  instanceProcess: InstanceProcess = new InstanceProcess();
  documento: Document = new Document();
  documentObservations: DocumentObservations = new DocumentObservations();
  observacionSaveDto: ObservacionSaveDto = new ObservacionSaveDto();
  observations: ObservacionesListDataDTO[] = [];
  documentoRequest: DocumentoRequest = new DocumentoRequest();
  user: User = new User();
  process: Process = new Process();
  treeDependence: boolean = false;
  userDestination: boolean = false;
  showDependencias: boolean = false;
  dependenseDisabled: boolean = false;
  cargosAsignado: boolean = false;
  isModalOpen: boolean = false;
  treeTrd: boolean = false;
  selectedFile: File | null = null;
  dateCurrent: Date = new Date();
  indicativo: string = '1DI'; // Indicativo para el primer proceso estado con el que se crea un documento interno
  formDisabled: boolean = false;
  disabledAdjuntos: boolean = false;

  data_t: DependenceTrd[] = [];
  data_c: ClassificationTypesDTO[] = [];
  data_up_user_crea: Position[] = [];
  data_up_user_asig: Position[] = [];
  showCheckboxes: boolean = false;
  selectedDependences: Dependence[] = [];
  isMin: boolean = window.innerWidth <= 768;
  showButtonDownload: boolean = false;

  showObservaciones: boolean = false;
  showTrd: boolean = false;
  spinner: boolean = false;
  showDocumentoRelacionado: boolean = false;
  documentoRelacionado: Document | null = null;

  isRotated: boolean = false;
  menuIcon: string = '/assets/img/menuDesplegable.svg';

  isLoading = false;
  selectedQuestion: any = null;

  questions: any[] = [
    { name: 'Sí', key: 1 },
    { name: 'No', key: 0 },
  ];

  constructor(
    private dataShared: DataSharedService,
    private data_cService: ClassificationService,
    private data_upService: UserPositionService,
    private storageService: StorageService,
    private documentObservationsService: DocumentObservationsService,
    private messageService: MessageService,
    private authService: AuthService,
    private documentoService: DocumentoService
  ) { }

  ngOnInit(): void {
    this.selectedQuestion = this.questions[1]; // Por defecto se marca la opcion "No"

    this.process = this.dataShared.getProcess();
    this.user = this.authService.getUserInfo();
    this.loadData();
    this.showButtonDownload = false;

    if (localStorage.getItem('instanceDocument')) {
      this.instanceProcess = JSON.parse(
        localStorage.getItem('instanceDocument')
      );

      // Cargar el documento desde la instancia del proceso
      if (this.instanceProcess.documento) {
        this.documento = this.instanceProcess.documento;
      }

      // Dependencia o Usuario de destino
      if (this.instanceProcess.documento.usuarioDestino) {
        this.selectedQuestion = this.questions[0];
      }
      // Dependencia o Usuario de destino

      this.indicativo = this.instanceProcess.procesoEstado.indicativo;
      if (
        this.instanceProcess.procesoEstado.indicativo == '2DI' ||
        this.instanceProcess.procesoEstado.indicativo == '6DI' ||
        this.instanceProcess.procesoEstado.indicativo == '7DI'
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
        this.indicativo == '2DI' ||
        this.indicativo == '3DI' ||
        this.indicativo == '6DI' ||
        this.indicativo == '7DI' ||
        this.indicativo == '8DI' ||
        this.indicativo == '9DI' ||
        this.indicativo == '10DI' ||
        this.indicativo == '11DI'
      ) {
        this.formDisabled = true;
      }

      if (
        this.indicativo == '2DI' ||
        this.indicativo == '3DI' ||
        this.indicativo == '6DI' ||
        this.indicativo == '7DI' ||
        this.indicativo == '8DI' ||
        this.indicativo == '9DI' ||
        this.indicativo == '10DI' ||
        this.indicativo == '11DI'
      ) {
        this.disabledAdjuntos = true;
      }

      if (this.indicativo == '1DI') {
        this.showDependencias = true;
        this.dependenseDisabled = false;
      }

      if (
        this.indicativo == '2DI' ||
        this.indicativo == '3DI' ||
        this.indicativo == '6DI' ||
        this.indicativo == '7DI' ||
        this.indicativo == '8DI' ||
        this.indicativo == '9DI' ||
        this.indicativo == '10DI' ||
        this.indicativo == '11DI'
      ) {
        this.showDependencias = true;
        this.dependenseDisabled = true;
      }

      if (
        (this.indicativo == '6DI' ||
          this.indicativo == '7DI' ||
          this.indicativo == '2DI' ||
          this.indicativo == '8DI') && this.instanceProcess.usuarioAsignado?.username === this.authService.getUserInfo().username
      ) {
        this.showObservaciones = true;
      }

      if (
        (this.indicativo == '8DI' ||
        this.indicativo == '10DI' ||
        this.indicativo == '11DI') &&
        this.instanceProcess.documento.radicado
      ) {
        this.showTrd = true;
      }

      // Mostrar documento relacionado si tiene docRelated y el indicativo termina en DI
      if (this.instanceProcess.documento.docRelated && this.indicativo.endsWith('DI')) {
        this.showDocumentoRelacionado = true;
        this.loadDocumentoRelacionado(this.instanceProcess.documento.docRelated);
      }
    }
    if (this.instanceProcess.procesoEstado !== undefined) {
      if (this.instanceProcess.procesoEstado.nombre == 'Firmado y asignado') {
        this.showButtonDownload = true;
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


      // Dependencia o Usuario de destino
      if (this.documento.usuarioDestino) {
        this.selectedQuestion = this.questions[0];
      }
      // Dependencia o Usuario de destino

      if (this.documento.id) {
        this.searchObservations(this.documento.id);
      }

      // Mostrar documento relacionado si tiene docRelated y el indicativo termina en DI
      if (this.documento.docRelated && this.indicativo && this.indicativo.endsWith('DI')) {
        this.showDocumentoRelacionado = true;
        this.loadDocumentoRelacionado(this.documento.docRelated);
      }
    }
  }

  loadDocumentoRelacionado(docRelatedId: number) {
    // Solo cargamos información básica para mostrar el link
    this.documentoService.getById(docRelatedId).subscribe({
      next: (documento) => {
        this.documentoRelacionado = documento;
      },
      error: (error) => {
        console.error('Error al cargar documento relacionado:', error);
      }
    });
  }

  abrirDocumentoRelacionado(documentoRelacionado: Document) {
    if (!documentoRelacionado || !documentoRelacionado.id) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'No se puede abrir el documento relacionado'
      });
      return;
    }

    this.spinner = true;

    // Obtener la instancia del proceso del documento relacionado
    this.documentoService.getProcesoInstanciaByDocumento(documentoRelacionado.id).subscribe({
      next: (procesoInstancia) => {
        if (procesoInstancia && procesoInstancia.id) {
          // Obtener el documento completo con todos sus datos
          this.documentoService.getById(documentoRelacionado.id).subscribe({
            next: (documentoCompleto) => {
              // Limpiar completamente el localStorage antes de actualizar
              localStorage.removeItem('instanceDocument');
              localStorage.removeItem('document');
              localStorage.removeItem('process');

              // Actualizar con los nuevos datos del documento relacionado
              localStorage.setItem('instanceDocument', JSON.stringify(procesoInstancia));
              localStorage.setItem('document', JSON.stringify(documentoCompleto));
              localStorage.setItem('process', JSON.stringify(procesoInstancia.proceso));

              // Actualizar dataShared
              this.dataShared.setInstanceProcess(procesoInstancia);
              this.dataShared.setDocument(documentoCompleto);
              this.dataShared.setProcess(procesoInstancia.proceso);

              // Recargar la página para que se inicialice todo desde cero
              window.location.reload();
            },
            error: (error) => {
              console.error('Error al cargar el documento completo:', error);
              this.spinner = false;
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: 'Error al cargar el documento relacionado'
              });
            }
          });
        } else {
          this.spinner = false;
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se encontró la instancia del documento relacionado'
          });
        }
      },
      error: (error) => {
        console.error('Error al obtener la instancia del documento relacionado:', error);
        this.spinner = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al abrir el documento relacionado'
        });
      }
    });
  }

  loadFormData() {
    // Recargar los datos necesarios para el formulario

    // Verificar si debe mostrar TRD (solo si el documento tiene radicado)
    if (
      (this.indicativo == '8DI' ||
      this.indicativo == '10DI' ||
      this.indicativo == '11DI') &&
      this.documento.radicado
    ) {
      this.showTrd = true;
    } else {
      this.showTrd = false;
    }

    // Verificar estado del formulario
    if (this.instanceProcess.procesoEstado) {
      if (this.instanceProcess.procesoEstado.nombre !== 'En progreso' &&
          this.instanceProcess.procesoEstado.nombre !== 'Devuelto') {
        this.formDisabled = true;
        this.disabledAdjuntos = true;
      } else {
        this.formDisabled = false;
        this.disabledAdjuntos = false;
      }
    }

    // Cargar cargos del usuario
    this.data_upService.getAllByUsuario(this.user.id).subscribe((data) => {
      this.data_up_user_crea = data;
    });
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

    if (this.documento.id) {
      this.searchObservations(this.documento.id);
    }
  }

  searchObservations(idDoc: number) {
    /* Consultando todas las observaciones del documento */
    this.documentObservationsService.getByDocument(idDoc).subscribe((data) => {
      this.observations = data;

    });
  }

  //Dependencias
  showTreeDependence() {
    this.treeDependence = true;
  }

  showTreeDependences() {
    this.treeDependence = true;
    this.showCheckboxes = true;
  }

  hiddenTreeDependence() {
    this.treeDependence = false;
  }

  dependenceSelected(dependence: Dependence) {
    this.documento.dependenciaDestino = dependence;
    this.onInputChange(dependence);
  }

  onSelectedDependencesChange(selectedDependences: Dependence[]) {
    this.documento.dependenciasDestino = selectedDependences;
    this.onInputChange(selectedDependences);
  }
  //Dependencias


  //Usuario Destino
  showUserDestination() {
    this.userDestination = true;
  }

  hiddenUserDestination() {
    this.userDestination = false;
  }

  userDestinationSelected(user: User) {
    this.documento.usuarioDestino = user;
    this.onInputChange(this.documento.usuarioDestino);
    this.hiddenUserDestination();
  }

  clearUserDestination() {
    this.documento.usuarioDestino = null;
    this.onInputChange(this.documento);
  }
  //Usuario Destino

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
        alert('Por favor, seleccione un archivo de Word (.doc o .docx)');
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

  handleFormValid(isValid: boolean) { }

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
          console.error('Cadena Base64 no válida.');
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

    if (this.observacionSaveDto.observacion == null || this.observacionSaveDto.observacion == undefined) {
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
            detail: 'Observacion registrada con exito',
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
            detail: 'La observacion no fue registrada',
          });
        },
      });
    }
  }
}
