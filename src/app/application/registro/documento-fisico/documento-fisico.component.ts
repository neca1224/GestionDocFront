import { Component, OnInit } from '@angular/core';
import { Department } from 'src/app/models/department/department.model';
import { Document } from 'src/app/models/document/document.model';
import { InstanceProcess } from 'src/app/models/instanceProcess/instance-process.model';
import { Municipality } from 'src/app/models/municipality/municipality.model';
import { DataSharedService } from 'src/app/service/dataShared/data-shared.service';
import { DepartmentService } from 'src/app/service/department/department.service';
import { MunicipalityService } from 'src/app/service/municipality/municipality.service';
import { ClassificationTypesDTO } from '../../dto/classificationTypesDTO/classification-types-DTO';
import { ClassificationService } from 'src/app/service/classification/classification.service';
import { Trd } from 'src/app/models/trd/trd.model';
import { Position } from 'src/app/models/position/position.model';
import { UserPositionService } from 'src/app/service/userPosition/user-position.service';
import { User } from 'src/app/models/user/user.model';
import { Process } from 'src/app/models/process/process.model';
import { StorageService } from 'src/app/service/storage/storage.service';
import { UsersDocumentPhysical } from 'src/app/models/usersDocumentPhysical/users-document-physical';
import { UsersDocumentPhysicalService } from 'src/app/service/usersDocumentPhysical/users-document-physical.service';
import { MessageService } from 'primeng/api';
import { Classification } from 'src/app/models/classification/classification.model';
import { AuthService } from 'src/app/service/auth/auth.service';

@Component({
  selector: 'app-documento-fisico',
  templateUrl: './documento-fisico.component.html',
  styleUrls: ['./documento-fisico.component.css'],
  providers: [MessageService],
})
export class DocumentoFisicoComponent implements OnInit {
  selectedFile: File | null = null;
  validateRadicado: boolean = false;
  hideComponents: boolean = true;
  isModalOpen: boolean = false;
  disabledAdjuntos: boolean = false;

  // objetos vacios
  instanceProcess: InstanceProcess = new InstanceProcess();
  documento: Document = new Document();
  departmentSelected: Department = new Department();
  municipalitySelected: Municipality = new Municipality();
  treeTrd: boolean = false;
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
  userParticipateModel: UsersDocumentPhysical[] = [];
  userModel: User[] = [];
  isMin: boolean = window.innerWidth <= 768;

  showTrd: boolean = false;

  isRotated: boolean = false;
  menuIcon: string = '/assets/img/menuDesplegable.svg';

  constructor(
    private dataShared: DataSharedService,
    private departmentService: DepartmentService,
    private userPositionService: UserPositionService,
    private municipalityService: MunicipalityService,
    private classificationService: ClassificationService,
    private usersDocumentPhysicalService: UsersDocumentPhysicalService,
    private storageService: StorageService,
    private messageService: MessageService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.process = this.dataShared.getProcess();
    this.user = this.authService.getUserInfo();
    this.loadData();
    this.minDateCurrent.setDate(this.maxDateCurrent.getDate() - 15);

    // Carga los datos de un documento ya registrado
    if (localStorage.getItem('instanceDocument')) {
      this.instanceProcess = JSON.parse(
        localStorage.getItem('instanceDocument')
      );
      if (this.instanceProcess.documento.radicado != null) {
        this.validateRadicado = true;

        if (this.instanceProcess.procesoEstado.indicativo == '6DF' || 
          this.instanceProcess.procesoEstado.indicativo == '7DF') {
          this.hideComponents = false;
        }

        if (
          this.instanceProcess.procesoEstado.indicativo == '6DF' || 
          this.instanceProcess.procesoEstado.indicativo == '7DF'
        ) {
          this.disabledAdjuntos = true;
        }

        if (
          this.instanceProcess.procesoEstado.indicativo == '6DF' || 
          this.instanceProcess.procesoEstado.indicativo == '7DF'
        ) {
          this.showTrd = true;
        }

        // obtener los usuarios que participaron en el documento
        this.usersDocumentPhysicalService
          .getByDocument(this.instanceProcess.documento.id)
          .subscribe((data) => {
            this.userParticipateModel = data;
          });
      }
    }
    //

    // Carga el contenido del formulario si se refresca la pagina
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

      // Colocamos la informacion en la siguiente tabla de visualizacion
      this.documentModel.push(this.documento);
      //

      // Si ya se selecciono un lugar de suscripcion
      if (this.documento.lugarSuscripcion) {
        if (this.documento.lugarSuscripcion.departamento !== null || this.documento.lugarSuscripcion.departamento !== undefined) {
          this.departmentSelected = this.documento.lugarSuscripcion.departamento;
        }

        this.loadMunicipality(this.departmentSelected);
        if (this.documento.lugarSuscripcion !== null || this.documento.lugarSuscripcion !== undefined) {
          this.municipalitySelected = this.documento.lugarSuscripcion;
        }
      }
      //

      // Si ya se selecciono una fecha de suscripcion
      if (this.documento.fechaSuscripcion) {
        this.documento.fechaSuscripcion = new Date(
          this.documento.fechaSuscripcion
        );
      }
      //

    }
    //
  }

  /**
   * Metodo para cargar la informacion necesaria del formulario
   */
  loadData() {
    this.classificationService
      .getByClassificationType()
      .subscribe((response) => {
        this.classificationModel = response;
      });

    this.userPositionService.getAllByUsuario(this.user.id).subscribe((data) => {
      this.positionModel = data;
    });

    this.departmentService.getAll().subscribe((response) => {
      this.departmentModel = response;
    });
  }

  /**
   * Metodo para obtener los municipios de una dependencia
   * @param department
   */
  loadMunicipality(department: Department) {
    this.municipalityService.getById(department.id).subscribe((response) => {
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

  onCargoChange(position: Position){
    this.documento.cargoElabora = position;
    this.onInputChange(this.documento.cargoElabora);
  }

  onClasificacionChange(classification: Classification){
    this.documento.clasificacion = classification;
    this.onInputChange(this.documento.clasificacion);
  }

  /**
   * Función que se ejecuta cuando el valor de algun campo del formulario cambie
   */
  onInputChange(event: any): void {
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
    this.storageService
      .getFile(
        this.documento.path,
        'FILE',
        ' ',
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
          console.error('Archivo No Valido.');
        }
      });
  }
}
