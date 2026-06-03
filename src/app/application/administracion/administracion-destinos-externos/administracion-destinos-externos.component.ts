import { ExternalDestinationView } from 'src/app/models/externalDestination/externalDestination-view.model';
import { ExternalDestinationTypeService } from './../../../service/externalDestinationType/external-destination-type.service';
import { ExternalDestinationService } from './../../../service/externalDestination/external-destination.service';
import { ExternalDestinationType } from './../../../models/externalDestinationType/externalDestinationType';
import { ExternalDestination } from './../../../models/externalDestination/externalDestination';
import { Component, OnInit } from '@angular/core';
import {
  MessageService,
  ConfirmationService,
  Message,
  ConfirmEventType,
} from 'primeng/api';
import { Department } from 'src/app/models/department/department.model';
import { Municipality } from 'src/app/models/municipality/municipality.model';
import { DepartmentService } from 'src/app/service/department/department.service';
import { MunicipalityService } from 'src/app/service/municipality/municipality.service';
import { ExternalDestinationList } from 'src/app/models/externalDestination/externalDestination-list.model';
import { ExternalDestinationSave } from 'src/app/models/externalDestination/externalDestination-save.model';

@Component({
  selector: 'app-administracion-destinos-externos',
  templateUrl: './administracion-destinos-externos.component.html',
  styleUrls: ['./administracion-destinos-externos.component.css'],
  providers: [MessageService, ConfirmationService],
})
export class AdministracionDestinosExternosComponent implements OnInit {
  externalDestinations: ExternalDestinationList[] = [];
  externalDestinationTypes: ExternalDestinationType[] = [];
  externalDestination: ExternalDestinationSave = new ExternalDestinationSave();
  departmentSelected: Department = new Department();
  municipalitySelected: Municipality = new Municipality();
  externalDestinationView: ExternalDestinationView =
    new ExternalDestinationView();
  departmentModel: Department[] = [];
  municipalityModel: Municipality[] = [];
  external: ExternalDestination = new ExternalDestination();

  // variable para los mensajes de alerta
  msgs: Message[] = [];

  pageTitle = 'ADMINISTRACIÓN DE DESTINOS EXTERNOS';
  textDialog: string = 'DESTINO EXTERNO';
  showDialog: boolean = false;
  showInputDialog: boolean = false;
  spinner: boolean = false;
  displayModalDelete: boolean;

  isRotated: boolean = false;
  menuIcon: string = '/assets/img/menuDesplegable.svg';

  constructor(
    private extDService: ExternalDestinationService,
    private extDTypeService: ExternalDestinationTypeService,
    private departmentService: DepartmentService,
    private municipalityService: MunicipalityService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
  ) { }

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.spinner = true;
    this.extDService.findAll().subscribe((data) => {
      this.externalDestinations = data;
    });
    this.extDTypeService.getAll().subscribe((data) => {
      this.externalDestinationTypes = data;
    });
    this.departmentService.getAll().subscribe((response) => {
      this.departmentModel = response;
      this.spinner = false;
    });
  }

  /**
   * Metodo para obtener los municipios de una dependencia
   * @param department
   */
  loadMunicipality(department: Department) {
    this.spinner = true;
    this.municipalityService.getById(department.id).subscribe((response) => {
      this.municipalityModel = response;
      this.spinner = false;
      this.showDialog = true;
      this.showInputDialog = true;
    });
  }

  create() {
    this.showDialog = true;
    this.externalDestinationView = new ExternalDestinationView();
    this.externalDestination.estado = true;
    this.departmentSelected = new Department();
    this.municipalitySelected = new Municipality();
    this.textDialog = 'Crear Destino Externo';
    this.showInputDialog = false;
  }

  edit(externalDestination: ExternalDestinationView) {
    this.extDService
      .getByExternalDestinationView(externalDestination.id)
      .subscribe((data) => {
        this.externalDestinationView = data;

        this.departmentSelected = new Department();
        this.municipalitySelected = new Municipality();

        if (this.externalDestinationView.municipioId) {
          this.departmentSelected.id =
            this.externalDestinationView.departamentoId;
          this.municipalitySelected.id =
            this.externalDestinationView.municipioId;
          this.loadMunicipality(this.departmentSelected);
        }
      });
    this.externalDestination = externalDestination;
    this.textDialog = 'Editar Destino Externo';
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
    this.externalDestination.municipioId = this.municipalitySelected.id;
  }

  delete(externalDestination: ExternalDestination) {
    this.external = externalDestination;
    this.displayModalDelete = true;
  }

  confirmDelete() {
    this.displayModalDelete = false;
    this.spinner = true;
    this.extDService.delete(this.external.id).subscribe(data => {
      this.spinner = false;
      if (data) {
        this.messageService.add({
          severity: 'success',
          summary: 'Correcto',
          detail: 'Destino Externo Eliminado!',
        });
        this.spinner = true;
        this.loadData();
      } else {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No Se Logro Eliminar El Destino Externo!',
        });
      }
    });
  }

  cancelDelete(){
    this.displayModalDelete = false;
    this.messageService.add({
      severity: 'warn',
      summary: 'Cancelado',
      detail: 'Eliminación Cancelada!',
    });
  }

  //Guardar la informacion
  save() {
    this.externalDestination = new ExternalDestinationSave();
    this.externalDestinationView.departamentoId = this.departmentSelected.id;
    this.externalDestinationView.municipioId = this.municipalitySelected.id;
    if (this.validateForm(this.externalDestinationView)) {
      this.showDialog = false;
      this.spinner = true;
      this.externalDestination.nombre =
        this.externalDestinationView.nombre.toUpperCase();
      this.externalDestination.sigla =
        this.externalDestinationView.sigla.toUpperCase();
      this.externalDestination.direccion =
        this.externalDestinationView.direccion.toUpperCase();
      this.externalDestination.tipoId = this.externalDestinationView.tipoId;
      this.externalDestination.estado = this.externalDestinationView.estado;
      this.externalDestination.municipioId =
        this.externalDestinationView.municipioId;

      this.extDService.save(this.externalDestination).subscribe({
        next: (response) => {
          if (response) {
            this.spinner = false;
            this.messageService.add({
              severity: 'success',
              summary: 'Correcto',
              detail: 'Registro Creado!',
            });
            this.loadData(); // Refrescamos los datos de la tabla
          } else {
            this.spinner = false;
            this.showDialog = true;
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'El Destino Externo Ya Existe En El Sistema!',
            });
          }
        },
        error: (err) => {
          this.spinner = false;
          this.showDialog = true;
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No Se Pudo Crear El Destino Externo!',
          });
        },
      });
    }
  }
  //

  //Actualizar la informacion
  update() {
    this.externalDestinationView.departamentoId = this.departmentSelected.id;
    this.externalDestinationView.municipioId = this.municipalitySelected.id;
    if (this.validateForm(this.externalDestinationView)) {
      this.showDialog = false;
      this.spinner = true;
      this.externalDestination.id = this.externalDestinationView.id;
      this.externalDestination.nombre =
        this.externalDestinationView.nombre.toUpperCase();
      this.externalDestination.sigla =
        this.externalDestinationView.sigla.toUpperCase();
      this.externalDestination.direccion =
        this.externalDestinationView.direccion.toUpperCase();
      this.externalDestination.tipoId = this.externalDestinationView.tipoId;
      this.externalDestination.municipioId = this.municipalitySelected.id;
      this.externalDestination.estado = this.externalDestinationView.estado;

      this.extDService.update(this.externalDestination).subscribe({
        next: (response) => {
          if (response) {
            this.spinner = false;
            this.messageService.add({
              severity: 'success',
              summary: 'Correcto',
              detail: 'Registro Actualizado!',
            });
            this.loadData(); // Refrescamos los datos de la tabla
          } else {
            this.spinner = false;
            this.showDialog = true;
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'El Destino Externo No Existe En El Sistema!',
            });
          }
        },
        error: (err) => {
          this.spinner = false;
          this.showDialog = true;
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No Se Pudo Actualizar El Destino Externo!',
          });
        },
      });
    }
  }
  //

  // Funcion para la validacion del formulario
  validateForm(externalDestination: ExternalDestinationView) {
    if (
      externalDestination.nombre == null ||
      externalDestination.nombre == undefined
    ) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite El Nombre',
      });
      return false;
    }

    if (
      externalDestination.sigla == null ||
      externalDestination.sigla == undefined
    ) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite La Sigla',
      });
      return false;
    }

    if (
      externalDestination.tipoId == null ||
      externalDestination.tipoId == undefined
    ) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Seleccione El Tipo',
      });
      return false;
    }

    if (
      externalDestination.municipioId == null ||
      externalDestination.municipioId == undefined
    ) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Seleccione El Departamento Y El Municipio',
      });
      return false;
    }

    if (
      externalDestination.direccion == null ||
      externalDestination.direccion == undefined
    ) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite La Dirección',
      });
      return false;
    }

    return true;
  }
}
