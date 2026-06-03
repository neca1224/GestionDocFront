import { Component, OnInit } from '@angular/core';
import { Department } from 'src/app/models/department/department.model';
import { InstanceProcess } from 'src/app/models/instanceProcess/instance-process.model';
import { Municipality } from 'src/app/models/municipality/municipality.model';
import { Process } from 'src/app/models/process/process.model';
import { User } from 'src/app/models/user/user.model';
import { ClassificationTypesDTO } from '../../dto/classificationTypesDTO/classification-types-DTO';
import { Position } from 'src/app/models/position/position.model';
import { DataSharedService } from 'src/app/service/dataShared/data-shared.service';
import { DepartmentService } from 'src/app/service/department/department.service';
import { UserPositionService } from 'src/app/service/userPosition/user-position.service';
import { MunicipalityService } from 'src/app/service/municipality/municipality.service';
import { ClassificationService } from 'src/app/service/classification/classification.service';
import { StorageService } from 'src/app/service/storage/storage.service';
import { Document } from 'src/app/models/document/document.model';
import { Trd } from 'src/app/models/trd/trd.model';
import { Dependence } from 'src/app/models/dependence/dependence.model';
import { ExternalDestination } from 'src/app/models/externalDestination/externalDestination';
import { ExternalDestinationService } from 'src/app/service/externalDestination/external-destination.service';
import { DocumentObservations } from 'src/app/models/documentObservations/documentObservations.model';
import { MessageService } from 'primeng/api';
import { DocumentObservationsService } from 'src/app/service/documentObservations/document-observations.service';
import emailMask from 'text-mask-addons/dist/emailMask';
import { ObservacionesListDataDTO } from '../../dto/observacionesDocDTO/observaciones-list-data-dto';
import { ObservacionSaveDto } from '../../dto/observacionesDocDTO/observacion-save-dto';
import { Classification } from 'src/app/models/classification/classification.model';
import { AuthService } from 'src/app/service/auth/auth.service';


@Component({
  selector: 'app-documento-entrante',
  templateUrl: './documento-entrante.component.html',
  styleUrls: ['./documento-entrante.component.css'],
  providers: [MessageService],
})
export class DocumentoEntranteComponent implements OnInit {
  selectedFile: File | null = null;
  validateRadicado: boolean = false;
  hideComponents: boolean = true;
  isModalOpen: boolean = false;

  displayModalExternalEntity: boolean;
  externalEntitySelected: ExternalDestination = new ExternalDestination();

  documentObservations: DocumentObservations = new DocumentObservations();
  observacionSaveDto: ObservacionSaveDto = new ObservacionSaveDto();
  observations: ObservacionesListDataDTO[] = [];

  // objetos vacios
  instanceProcess: InstanceProcess = new InstanceProcess();
  documento: Document = new Document();
  departmentSelected: Department = new Department();
  municipalitySelected: Municipality = new Municipality();
  treeTrd: boolean = false;
  treeDependence: boolean = false;
  formDisabled: boolean = false;
  maxDateCurrent: Date = new Date();
  minDateCurrent: Date = new Date();
  user: User = new User();
  process: Process = new Process();

  // variables para los objetos en arreglo
  departmentModel: Department[] = [];
  municipalityModel: Municipality[] = [];
  classificationModel: ClassificationTypesDTO[] = [];
  positionModel: Position[] = [];
  documentModel: Document[] = [];
  externalDestinationModel: ExternalDestination[] = [];

  showObservaciones: boolean = false;
  showTrd: boolean = false;
  spinner: boolean = false;

  isLoading = false;

  public emailMask = emailMask;

  constructor(
    private dataShared: DataSharedService,
    private departmentService: DepartmentService,
    private userPositionService: UserPositionService,
    private municipalityService: MunicipalityService,
    private classificationService: ClassificationService,
    private externalDestinationService: ExternalDestinationService,
    private storageService: StorageService,
    private documentObservationsService: DocumentObservationsService,
    private messageService: MessageService,
    private authService: AuthService
  ) {
    this.documento.fechaSuscripcion = new Date();
  }

  ngOnInit(): void {
    this.process = this.dataShared.getProcess();
    this.user = this.authService.getUserInfo();
    this.loadData();

    if (localStorage.getItem('instanceDocument')) {
      this.instanceProcess = JSON.parse(localStorage.getItem('instanceDocument'));
      if (this.instanceProcess.documento.radicado != null) {
        this.validateRadicado = true;

        if (this.instanceProcess.procesoEstado.indicativo == '3EE' ||
          this.instanceProcess.procesoEstado.indicativo == '4EE') {
          this.hideComponents = false;
        }
        if (this.instanceProcess.procesoEstado.indicativo == "2EE" || 
          this.instanceProcess.procesoEstado.indicativo == '6EE'
        ) {
          this.formDisabled = true;
        }
        if (this.instanceProcess.procesoEstado.indicativo == '2EE' ||
          (this.instanceProcess.procesoEstado.indicativo == '3EE' &&
            this.instanceProcess.usuarioAsignado.username === this.authService.getUserInfo().username)
        ) {
          this.showObservaciones = true;
        }
        if (
          this.instanceProcess.procesoEstado.indicativo == '3EE' || 
          this.instanceProcess.procesoEstado.indicativo == '6EE'
        ) {
          this.showTrd = true;
        }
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

      this.documentModel.push(this.documento);

      if (this.documento.lugarSuscripcion) {
        this.departmentSelected = this.documento.lugarSuscripcion.departamento;

        this.loadMunicipality(this.departmentSelected);
        this.municipalitySelected = this.documento.lugarSuscripcion;
      }

      if (this.documento.fechaSuscripcion) {
        this.documento.fechaSuscripcion = new Date(this.documento.fechaSuscripcion);
      }


      if (this.documento.id) {
        this.searchObservations(this.documento.id);
      }

    }
  }

  /**
   * Metodo para cargar la informacion necesaria del formulario
   */
  loadData() {
    this.spinner = true;
    this.classificationService.getByClassificationType().subscribe((response) => {
      this.classificationModel = response;
    });

    this.userPositionService.getAllByUsuario(this.user.id).subscribe((data) => {
      this.positionModel = data;
    });

    this.departmentService.getAll().subscribe(response => {
      this.departmentModel = response;
    });

    this.externalDestinationService.getAll().subscribe((data) => {
      this.externalDestinationModel = data;
      this.spinner = false;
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

  /**
     * Metodo para obtener los municipios de una dependencia
     * @param department
     */
  loadMunicipality(department: Department) {
    this.municipalityService.getById(department.id).subscribe(response => {
      this.municipalityModel = response;
    });
  }

  /**
   * Metodo para validar el departamento seleccionado y enviarlo
   * para cargar los municipios
   * @param $event
   */
  onDepartmentChange($event) {
    this.loadMunicipality(this.departmentSelected);
  }

  /**
   * Metodo para extraer el municipio seleccionado
   * @param $event
   */
  onMunipalityChange($event) {
    if (this.municipalitySelected.id !== null || this.municipalitySelected.id !== undefined) {
      this.documento.lugarSuscripcion = this.municipalitySelected;
      this.onInputChange(this.documento.lugarSuscripcion);
    }
  }

  /**
   * Funciones para mostrar, ocultar y extraer la TRD
   */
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

  /**
   *
   */
  showModalExternalEntity() {
    this.displayModalExternalEntity = true;
    this.externalEntitySelected = this.documento.destinoExterno;
  }

  entitySelectedModal(externalDestination: ExternalDestination) {
    this.documento.destinoExterno = externalDestination;
    this.displayModalExternalEntity = false;
  }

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

  /**
   * Función que se ejecuta cuando el valor de algun campo del formulario cambie
   */
  onInputChange(event: any): void {
    // convertir valores de remitente en mayusculas
    if (this.documento.nombreAutorExterno) {
      this.documento.nombreAutorExterno = this.documento.nombreAutorExterno.toUpperCase();
    }
    if (this.documento.gradoExterno) {
      this.documento.gradoExterno = this.documento.gradoExterno.toUpperCase();
    }
    if (this.documento.cargoExterno) {
      this.documento.cargoExterno = this.documento.cargoExterno.toUpperCase();
    }

    if (localStorage.getItem('instanceDocument')) {
      this.dataShared.setInstanceProcess(this.instanceProcess);
    }
    this.dataShared.setDocument(this.documento);
  }

  /**
   * Funcion para validar el archivo cargado
   * @param event
   */
  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      const validExtensions = ['.pdf'];
      const fileExtension = file.name.split('.').pop();
      this.documento.extension = fileExtension;
      if (validExtensions.includes(`.${fileExtension}`)) {
        this.selectedFile = file;
      } else {
        alert('Por Favor Seleccione Un Archivo De Pdf (.pdf)');
        this.selectedFile = null;
      }
      this.onInputChange(this.documento);
    }
  }

  openModal() {
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

  handleFormValid(isValid: boolean) {
  }

  handleFormValues(values: { why: string; forWhom: string; forWhat: string }) {
    this.storageService.getFile(
      this.documento.path, 
      "FILE", 
      " ", 
      "El Usuario Descargo El Documento Por Qué: "+values.why, 
      values.forWhom, 
      values.forWhat, 
      this.documento.radicado != null ? this.documento.id : null
    ).subscribe((data) => {
      // comprobación de que base64String esté en el formato correcto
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

  downloadSticker() {
    this.storageService
      .getFile(
        this.documento.sticker,
        'FILE',
        ' ',
        'Descarga Del Sticker',
        'Descarga Del Sticker',
        'Descarga Del Sticker',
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
