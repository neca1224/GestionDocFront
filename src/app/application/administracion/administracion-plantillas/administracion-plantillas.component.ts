import { PlantillaSave } from './../../dto/administracionPlantillaDTO/PlantillaSave';
import { PlantillaRequest } from './../../dto/plantilla/PlantillaRequest';
import { TemplateCategory } from './../../../models/templateCategory/template-category.model';
import { PlantillaService } from './../../../service/plantilla/plantilla.service';
import { Template } from './../../../models/template/template.model';
import { Component, OnInit } from '@angular/core';
import {
  ConfirmEventType,
  ConfirmationService,
  Message,
  MessageService,
} from 'primeng/api';
import { PlantillaCategoriaService } from 'src/app/service/plantillaCategoria/plantilla-categoria.service';
import { Process } from 'src/app/models/process/process.model';
import { ProcessService } from 'src/app/service/process/process.service';
import { WildcardService } from 'src/app/service/wildcard/wildcard.service';
import { Wildcard } from 'src/app/models/wildcard/Wildcard.model';
import { PlantillaList } from '../../dto/administracionPlantillaDTO/PlantillaList';
import { PlantillaView } from '../../dto/administracionPlantillaDTO/PlantillaView';
import { PlantillaDelete } from '../../dto/administracionPlantillaDTO/PlantillaDelete';

@Component({
  selector: 'app-administracion-plantillas',
  templateUrl: './administracion-plantillas.component.html',
  styleUrls: ['./administracion-plantillas.component.css'],
  providers: [MessageService, ConfirmationService],
})
export class AdministracionPlantillasComponent implements OnInit {
  plantillas: Template[] = [];
  categorias: TemplateCategory[] = [];
  procesos: Process[] = [];
  wildcards: Wildcard[] = [];
  plantillaLista: PlantillaList[] = [];
  // variable para los mensajes de alerta
  msgs: Message[] = [];

  pageTitle = 'ADMINISTRACIÓN DE PLANTILLAS';
  textDialog: string = 'PLANTILLA';
  plantilla: Template = new Template();
  plantillaLabels: PlantillaList = new PlantillaList();
  PlantillaSave: PlantillaSave = new PlantillaSave();
  plantillaView: PlantillaView = new PlantillaView();
  plantillaRequest: PlantillaRequest = new PlantillaRequest();
  selectedFile: File | null = null;
  showDialogPlantilla: boolean = false;
  readonlyDialog: boolean = false;
  showInputDialog: boolean = false;
  showDialogWildCards: boolean = false;
  spinner: boolean = false;
  autoDisplay: boolean = false;

  isRotated: boolean = false;
  menuIcon: string = '/assets/img/menuDesplegable.svg';

  constructor(
    private plantillaService: PlantillaService,
    private categoriaService: PlantillaCategoriaService,
    private procesoService: ProcessService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private wildcardService: WildcardService
  ) { }

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.spinner = true;
    this.plantillaService.getListaPlantillas().subscribe((data) => {
      this.plantillaLista = data;
    });
    this.categoriaService.getAll().subscribe((data) => {
      this.categorias = data;
    });
    this.procesoService.getAll().subscribe((data) => {
      this.procesos = data;
    });
    this.wildcardService.getAll().subscribe((data) => {
      this.wildcards = data;
      this.spinner = false;
    });
  }

  create() {
    this.showDialogPlantilla = true;
    this.plantillaView = new PlantillaView();
    this.textDialog = 'CREAR PLANTILLA';
    this.showInputDialog = false;
    this.readonlyDialog = false;
    this.selectedFile = null;
    this.autoDisplay = false;
  }

  edit(plantilla: PlantillaView) {
    this.showDialogPlantilla = true;
    this.autoDisplay = true;
    this.plantillaService.getByPlantillaView(plantilla.id).subscribe((data) => {
      this.plantillaView = data;
      if (this.plantillaView.cuando) {
        this.plantillaView.cuando = new Date(this.plantillaView.cuando);
      }
      if (this.plantillaView.cuandoMod) {
        this.plantillaView.cuandoMod = new Date(this.plantillaView.cuandoMod);
      }
    });
    this.textDialog = 'EDITAR PLANTILLA';
    this.showInputDialog = true;
    this.readonlyDialog = false;
    this.selectedFile = null;
  }

  //Eliminar plantilla
  delete(plantilla: PlantillaDelete) {
    this.confirmationService.confirm({
      message: `Está Seguro Que Desea Eliminar La Plantilla "${plantilla.nombre}" ?`,
      header: 'CONFIRMACIÓN DE ELIMINACIÓN',
      icon: 'pi pi-info-circle',
      accept: () => {
        this.spinner = true;
        this.plantillaService.delete(plantilla).subscribe({
          next: (response) => {
            this.spinner = false;
            this.messageService.add({
              severity: 'success',
              summary: 'Se Ha Eliminado La Plantilla Con Éxito!',
              detail: 'Plantilla Eliminada!',
            });
            this.loadData(); // Refrescamos los datos de la tabla
          },
          error: (err) => {
            this.spinner = false;
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No Se Pudo Eliminar La Plantilla!',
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

  //Plantilla
  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      const validExtensions = ['.doc', '.docx'];
      const fileExtension = file.name.split('.').pop();
      this.plantillaView.extension = fileExtension;
      if (validExtensions.includes(`.${fileExtension}`)) {
        this.selectedFile = file;
      } else {
        alert('Por Favor Seleccione Un Archivo De Word (.doc o .docx)');
        this.selectedFile = null;
      }
    }
  }
  //Plantilla

  //Guardar la información
  save() {
    this.plantillaRequest.plantillaSave = this.plantillaView;
    if (this.validateForm(this.plantillaView)) {
      this.showDialogPlantilla = false;
      this.spinner = true;
      if (this.selectedFile) {
        const reader = new FileReader();

        reader.onloadend = () => {
          if (reader.result) {
            const base64String = (reader.result as string).split(',')[1]; // Elimina el encabezado de datos base64
            this.plantillaRequest.plantillaSave.type = (
              reader.result as string
            ).split(',')[0];

            this.plantillaRequest.plantillaData = base64String;
            this.plantillaService.save(this.plantillaRequest).subscribe({
              next: (response) => {
                if (response) {
                  this.spinner = false;
                  this.messageService.add({
                    severity: 'success',
                    summary: 'Se Ha Registrado La Plantilla Con Éxito!',
                    detail: 'Plantilla Creada!',
                  });
                  this.loadData(); // Refrescamos los datos de la tabla
                } else {
                  this.spinner = false;
                  this.showDialogPlantilla = true;
                  this.messageService.add({
                    severity: 'error',
                    summary: 'Cargue Otra Plantilla',
                    detail: 'La Plantilla Cargada No Es Compatible',
                  });
                }
              },
              error: (err) => {
                this.spinner = false;
                this.showDialogPlantilla = true;
                this.messageService.add({
                  severity: 'error',
                  summary: 'Error',
                  detail: 'No Se Pudo Crear La Plantilla!',
                });
              },
            });
          }
        };

        reader.readAsDataURL(this.selectedFile); // Lee el archivo como base64
      } else {
        this.spinner = false;
        this.showDialogPlantilla = true;
        this.messageService.add({
          severity: 'warn',
          summary: 'Llene Todos Los Campos Del Formulario',
          detail: 'Cargue La Plantilla',
        });
      }
    }
  }
  //

  //Actualizar la informacion
  update() {
    this.plantillaRequest.plantillaUpdate = this.plantillaView;
    if (this.selectedFile) {
      this.showDialogPlantilla = false;
      this.spinner = true;
      const reader = new FileReader();
      reader.onloadend = () => {
        if (reader.result) {
          const base64String = (reader.result as string).split(',')[1]; // Elimina el encabezado de datos base64
          this.plantillaRequest.plantillaUpdate.type = (
            reader.result as string
          ).split(',')[0];

          this.plantillaRequest.plantillaData = base64String;
          this.plantillaService.update(this.plantillaRequest).subscribe({
            next: (response) => {
              if (response) {
                this.spinner = false;
                this.messageService.add({
                  severity: 'success',
                  summary: 'Se Ha Actualizado La Plantilla Con Éxito!',
                  detail: 'Plantilla Actualizada!',
                });
                this.loadData(); // Refrescamos los datos de la tabla
              } else {
                this.spinner = false;
                this.showDialogPlantilla = true;
                this.messageService.add({
                  severity: 'error',
                  summary: 'Cargue Otra Plantilla',
                  detail: 'La Plantilla Cargada No Es Compatible',
                });
              }
            },
            error: (err) => {
              this.spinner = false;
              this.showDialogPlantilla = true;
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: 'No Se Pudo Actualizar La Plantilla!',
              });
            },
          });
        }
      };

      reader.readAsDataURL(this.selectedFile); // Lee el archivo como base64
    } else {
      this.showDialogPlantilla = false;
      this.spinner = true;
      this.plantillaService.update(this.plantillaRequest).subscribe({
        next: (response) => {
          this.spinner = false;
          this.messageService.add({
            severity: 'success',
            summary: 'Se Ha Actualizado La Plantilla Con Éxito!',
            detail: 'Plantilla Actualizada!',
          });
          this.loadData(); // Refrescamos los datos de la tabla
        },
        error: (err) => {
          this.spinner = false;
          this.showDialogPlantilla = true;
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No Se Logro Actualizar La Plantilla!',
          });
        },
      });
    }
  }
  //

  // Mostrar modal con todos los WildCards del sistema
  viewWildcards() {
    this.showDialogWildCards = true;
  }
  //

  // Funcion para validar el formulario
  validateForm(plantilla: PlantillaView): boolean {
    if (plantilla.nombre == null || plantilla.nombre == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite El Nombre De La Plantilla',
      });
      return false;
    }

    if (plantilla.categoriaId == null || plantilla.categoriaId == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Seleccione La Categoria De La Plantilla',
      });
      return false;
    }

    if (plantilla.procesoId == null || plantilla.procesoId == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Seleccione El Proceso De La Plantilla',
      });
      return false;
    }
    return true;
  }
  //
}
