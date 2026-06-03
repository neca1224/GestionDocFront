import { ProcessState } from './../../../models/processState/process-state.model';
import { Process } from './../../../models/process/process.model';
import { ProcessService } from './../../../service/process/process.service';
import { ButtonService } from './../../../service/button/button.service';
import { ButtonManagerService } from './../../../service/button-manager/button-manager.service';
import { Button } from './../../../models/button/button.model';
import { Component, OnInit } from '@angular/core';
import {
  MessageService,
  ConfirmationService,
  Message,
  ConfirmEventType,
} from 'primeng/api';
import { ButtonManager } from 'src/app/models/button-manager/button-manager.model';
import { ProcessStateService } from 'src/app/service/processState/process-state.service';
import { ButtonManagerView } from 'src/app/models/button-manager/button-manager-view.model';
import { ButtonManagerList } from 'src/app/models/button-manager/button-manager-list.model';
import { ButtonList } from 'src/app/models/button/button-list.model';
import { ProcessList } from 'src/app/models/process/process-list';
import { ButtonManagerSave } from 'src/app/models/button-manager/button-manager-save.model';

@Component({
  selector: 'app-administracion-button-manager',
  templateUrl: './administracion-button-manager.component.html',
  styleUrls: ['./administracion-button-manager.component.css'],
  providers: [MessageService, ConfirmationService],
})
export class AdministracionButtonManagerComponent implements OnInit {
  buttonManagers: ButtonManagerList[] = [];
  processStates: ProcessState[] = [];
  buttons: ButtonList[] = [];
  processes: ProcessList[] = [];
  buttonManager: ButtonManagerSave = new ButtonManagerSave();
  buttonManagerView: ButtonManagerView = new ButtonManagerView();
  process: Process = new Process();
  spinner: boolean = false;

  // variable para los mensajes de alerta
  msgs: Message[] = [];

  pageTitle = 'ADMINISTRACIÓN DE BOTONES';
  textDialog: string = 'Botón';
  showDialog: boolean = false;
  showInputDialog: boolean = false;
  autoDisplayFirst: boolean = false;
  isNew: boolean = false;

  isRotated: boolean = false;
  menuIcon: string = '/assets/img/menuDesplegable.svg';

  constructor(
    private buttonManagerService: ButtonManagerService,
    private buttonService: ButtonService,
    private processStateService: ProcessStateService,
    private processService: ProcessService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
  ) { }

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.spinner = true;
    this.buttonManagerService.getAll().subscribe((data) => {
      this.buttonManagers = data;
      this.spinner = false;
    });
    this.buttonService.getAll().subscribe((data) => {
      this.buttons = data;
    });
    this.processService.getNameProcess().subscribe((data) => {
      this.processes = data;
    });
  }

  // Función que se ejecuta cuando el valor del proceso cambie
  onInputChange(event: any): void {
    if (this.process.id != null) {
      this.spinner = true;
      this.processStateService.getByProcess(this.process.id).subscribe((data) => {
        this.processStates = data;
        this.showDialog = true;
        this.spinner = false;
      });
    }
  }
  //

  create() {
    this.showDialog = true;
    this.buttonManagerView = new ButtonManagerView();
    this.process = new Process();
    this.textDialog = 'CREAR BOTÓN';
    this.showInputDialog = false;
    this.autoDisplayFirst = false;
    this.isNew = true;
  }

  view(buttonManager: ButtonManagerView) {
    this.spinner = true;
    this.textDialog = 'VISUALIZAR BOTÓN';
    this.showInputDialog = false;
    this.autoDisplayFirst = false;
    this.isNew = false;
    this.buttonManagerService.getByButtonManagerView(buttonManager.id).subscribe((data) => {
      this.buttonManagerView = data;
      if (this.buttonManagerView.cuando) {
        this.buttonManagerView.cuando = new Date(this.buttonManagerView.cuando);
      }
      this.process.id = this.buttonManagerView.procesoId;
      this.onInputChange(this.buttonManagerView);
    });
    //Setear buttonManagerSave para editar
    this.buttonManager = buttonManager;
  }

  //Eliminar boton
  delete(buttonManager: ButtonManager) {
    this.confirmationService.confirm({
      //message: `Está seguro que desea eliminar el botón "${buttonManager.button.text}" ?`,
      message: `Está Seguro Que Desea Eliminar El Botón `,
      header: 'CONFIRMACIÓN DE ELIMINACIÓN',
      icon: 'pi pi-info-circle',
      accept: () => {
        this.spinner = true;
        this.buttonManagerService.delete(buttonManager).subscribe({
          next: (response) => {
            this.spinner = false;
            this.messageService.add({
              severity: 'success',
              summary: 'Correcto',
              detail: 'Registro Eliminado!',
            });
            this.loadData(); // Refrescamos los datos de la tabla
          },
          error: (err) => {
            this.spinner = false;
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No Se Pudo Eliminar El Botón!',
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
  //

  //Guardar la información
  save() {
    if (this.validateForm(this.buttonManagerView)) {
      this.spinner = true;
      this.showDialog = false;
      this.buttonManagerView.procesoId = this.process.id;

      this.buttonManager.botonId = this.buttonManagerView.id;
      this.buttonManager.procesoEstadoId = this.buttonManagerView.procesoEstadoId;

      if (this.isNew === true) {
        this.buttonManagerService.save(this.buttonManager).subscribe({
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
              this.messageService.add({
                severity: 'warn',
                summary: 'El Botón Ya Existe En El Sistema',
                detail: 'Seleccione Otro Botón',
              });
            }
          },
          error: (err) => {
            this.spinner = false;
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No Se Pudo Crear El Botón!',
            });
          },
        });
      } else {
        this.buttonManagerService.update(this.buttonManager).subscribe({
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
              this.messageService.add({
                severity: 'warn',
                summary: 'El Botón Ya Existe En El Sistema!',
                detail: 'Seleccione Otro Botón',
              });
            }
          },
          error: (err) => {
            this.spinner = false;
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No Se Pudo Crear El Botón!',
            });
          },
        });
      }
    }
  }
  //

  // Funcion para la validacion del formulario
  validateForm(buttonManager: ButtonManagerView) {
    if (
      buttonManager.procesoEstadoId == null ||
      buttonManager.procesoEstadoId == undefined
    ) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Seleccione El Proceso Y El Estado',
      });
      return false;
    }

    if (buttonManager.id == null || buttonManager.id == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Seleccione El Botón',
      });
      return false;
    }
    return true;
  }
  //
}
