import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  ConfirmEventType,
  ConfirmationService,
  MessageService,
} from 'primeng/api';
import { Trd } from 'src/app/models/trd/trd.model';
import { TrdService } from 'src/app/service/trd/trd.service';
import { TrdEdit } from '../../dto/administracionTrdDTO/TrdEdit';
import { TrdSave } from '../../dto/administracionTrdDTO/TrdSave';
import { TrdList } from '../../dto/administracionTrdDTO/TrdList';
import { AuthService } from 'src/app/service/auth/auth.service';
import { TrdUpdateVersion } from '../../dto/administracionTrdDTO/TrdUpdateVersion';
import { DocumentOrganizationClassificationService } from 'src/app/service/documentOrganizationClassification/document-organization-classification.service';
import { DocumentOrganizationClassification } from 'src/app/models/documentOrganizationClassification/document-organization-classification.model';

interface TrdVersions {
  id: number;
  nombre: string;
}

@Component({
  selector: 'app-administracion-trd',
  templateUrl: './administracion-trd.component.html',
  styleUrls: ['./administracion-trd.component.css'],
  providers: [MessageService, ConfirmationService],
})
export class AdministracionTrdComponent implements OnInit {
  // titulos para pagina
  pageTitle = 'ADMINISTRACIÓN DE TRD';
  modalTittle = '';

  // nuevos objetos vacios
  trd: Trd = new Trd();
  trdEdit: TrdEdit = new TrdEdit();
  trdSave: TrdSave = new TrdSave();
  trdInfo: TrdUpdateVersion = new TrdUpdateVersion();

  // variable para el modal de editar y nueva trd
  displayModalTrd: boolean;
  displayModalSaveTrd: boolean;

  // variable para los objetos en arreglo
  trdModel: TrdList[] = [];
  classificationOrgModel: DocumentOrganizationClassification[] = [];

  isRotated: boolean = false;
  menuIcon: string = '/assets/img/menuDesplegable.svg';

  userSession: number;

  trdVersions: TrdVersions[] = [];

  spinner: boolean = false;
  hiddenButton: boolean = false;

  constructor(
    public trdService: TrdService,
    public router: Router,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private docOrgClassificationService: DocumentOrganizationClassificationService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.trdVersions = [{ id: 1, nombre: "V1" }, { id: 2, nombre: "V2" }];
    this.loadData();
  }

  /**
   * Metodo para cargar la informacion de todas las trd
   */
  loadData() {
    this.spinner = true;
    this.trdService.getAll().subscribe((response) => {
      this.hiddenButton = response[0].version =='V2'?true:false;
      this.trdModel = response;
      this.spinner = false;
    });

    this.docOrgClassificationService.getAll().subscribe((response) => {
      this.classificationOrgModel = response;
    });

    this.userSession = this.authService.getUserInfo().id;
  }

  getTipoSerieNom(id: number): string {
    const found = this.classificationOrgModel.find(x => x.id === id);
    return found ? found.nombre: '';
  }

  /**
   * Metodo para crear una nueva trd
   */
  newTrd() {
    this.trdSave = new TrdSave();
    this.trdSave.estado = true;
    this.trdSave.usuario = this.userSession;
    this.displayModalSaveTrd = true;
    this.modalTittle = 'CREAR TRD';
  }

  /**
   * Metodo para editar una trd
   */
  editTrd(trd: TrdList) {
    this.displayModalTrd = true;

    this.trdEdit.id = trd.id;
    this.trdEdit.nombre = trd.nombre;
    this.trdEdit.codigo = trd.codigo;
    this.trdEdit.estado = trd.estado;
    this.trdEdit.serie = trd.serie;
    this.trdEdit.usuario = this.userSession;
    this.trdEdit.tipoSerie = trd.tipoSerie;
    this.trdEdit.version = trd.version;
    this.trdEdit.tipologia = trd.tipologia;
    this.trdEdit.concepto = trd.concepto;

    this.modalTittle = 'EDITAR TRD';
  }

  /**
   * Metodo para guardar y editar una trd
   */
  onSubmit() {
    if (this.modalTittle === 'CREAR TRD') {
      if (this.validateForm(this.trdSave)) {
        this.displayModalSaveTrd = false;
        this.spinner = true;

        this.trdService
          .save(null, this.trdSave)
          .subscribe({
            next: (response) => {
              this.spinner = false;
              this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Trd Creada Con Éxito' });
              this.loadData();
            },
            error: (err) => {
              this.spinner = false;
              this.displayModalSaveTrd = true;
              this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No Se Logro Crear La Trd' });
            },
          });
      }
    } else {
      if (this.trdEdit.id != this.trdEdit.serie) {
        this.displayModalTrd = false;
        this.spinner = true;
        this.trdService
          .update(this.trdEdit)
          .subscribe({
            next: (response) => {
              this.spinner = false;
              this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Trd Actualizada Con Éxito' });
              this.loadData();
            },
            error: (err) => {
              this.spinner = false;
              this.displayModalTrd = true;
              this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No Se Logro Actualizar La Trd' });
            },
          });
      } else {
        this.spinner = false;
        this.displayModalTrd = true;
        this.messageService.add({
          severity: 'warn',
          summary: 'No Se Puede Seleccionar Asi Misma',
          detail: 'Seleccione Otra Serie',
        });
      }
    }
  }

  /**
   * Metodo para eliminar una trd
   * @param trdObject objeto de la trd a eliminar
   */
  deleteTrd(trdObject: Trd) {
    this.confirmationService.confirm({
      message: `Está Seguro Que Desea Eliminar El Usuario ${trdObject.nombre} ?`,
      header: 'Confirmación De Borrado',
      icon: 'pi pi-info-circle',
      accept: () => {
        this.spinner = true;
        this.trdService.delete(trdObject).subscribe({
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
              detail: 'No Se Pudo Eliminar La Dependencia',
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
              detail: 'Has cancelado',
            });
            break;
        }
      },
    });
  }

  // Funcion para validar el formulario
  validateForm(trd: TrdSave): boolean {
    if (trd.nombre == null || trd.nombre == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite El Nombre De La Trd',
      });
      return false;
    }

    if (trd.codigo == null || trd.codigo == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite El Código De La Trd',
      });
      return false;
    }
    return true;
  }
  //

  // Funcion para desactivar la version 1 de la TRD
  disabledV1() {
    this.spinner = true;
    this.trdService.disabledV1().subscribe(data => {
      if (data) {
        this.spinner = false;
        this.messageService.add({
          severity: 'success',
          summary: 'Correcto',
          detail: 'Versión 1 Activada',
        });
        this.loadData();
      } else {
        this.spinner = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No Se Pudo Desactivar La Version 2',
        });
      }
    });
  }

  // Funcion para desactivar la version 2 de la TRD
  disabledV2() {
    this.spinner = true;
    this.trdService.disabledV2().subscribe(data => {
      if (data) {
        this.spinner = false;
        this.messageService.add({
          severity: 'success',
          summary: 'Correcto',
          detail: 'Versión 1 Desactivada',
        });
        this.loadData();
      } else {
        this.spinner = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No Se Pudo Activar La Version 2',
        });
      }
    });
  }
}
