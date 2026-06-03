import { RecursoDownloadResponse } from 'src/app/application/dto/multimediaResourceDTO/RecursoDownloadResponse';
import { MultimediaResourceService } from './../../../service/multimediaResource/multimedia-resource.service';
import { ConfirmationService, Message, MessageService } from 'primeng/api';
import { MultimediaResource } from './../../../models/multimediaResource/multimediaResource';
import { Component, OnInit } from '@angular/core';
import { RecursoRequest } from '../../dto/multimediaResourceDTO/RecursoRequest';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { UtilService } from 'src/app/service/util/util.service';
import { StorageService } from 'src/app/service/storage/storage.service';

@Component({
  selector: 'app-administracion-documentacion',
  templateUrl: './administracion-documentacion.component.html',
  styleUrls: ['./administracion-documentacion.component.css'],
  providers: [MessageService, ConfirmationService],
})
export class AdministracionDocumentacionComponent implements OnInit {
  recursosMultimedia: MultimediaResource[] = [];
  recursoMultimedia: MultimediaResource = new MultimediaResource();
  recursoRequest: RecursoRequest = new RecursoRequest();
  recursoDownloadResponse: RecursoDownloadResponse =
    new RecursoDownloadResponse();
  selectedFile: File | null = null;
  formData = new FormData();

  // variable para los mensajes de alerta
  msgs: Message[] = [];

  pageTitle = 'ADMINISTRACIÓN DE DOCUMENTACIÓN';
  textDialog: string = 'RECURSO MULTIMEDIA';
  showDialog: boolean = false;
  showInputDialog: boolean = false;
  spinner: boolean = false;
  fileBase64: string | null = null;
  safeFileUrl: SafeResourceUrl | null = null;
  displayModalCancelDocument: boolean = false;


  constructor(
    private multimediaResourceService: MultimediaResourceService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private util: UtilService,
    private sanitizer: DomSanitizer,
    private storageService: StorageService
  ) { }

  ngOnInit(): void {
    this.loadData();
  }


  loadData() {
    this.spinner = true;
    this.multimediaResourceService.getAll().subscribe((data) => {
      this.recursosMultimedia = data;
      this.spinner = false;
    });
  }

  create() {
    this.showDialog = true;
    this.recursoMultimedia = new MultimediaResource();
    this.recursoMultimedia.estado = true;
    this.textDialog = 'Crear Recurso Multimedia';
    this.selectedFile = null;
    this.showInputDialog = false;
  }

  async edit(recursoMultimedia: MultimediaResource): Promise<void> {
    this.showDialog = true;
    this.recursoMultimedia = recursoMultimedia;
    this.textDialog = 'Editar Recurso Multimedia';
    this.selectedFile = null;
    this.showInputDialog = false;
    this.spinner = true;
    let data = await this.storageService
      .getFile(
        recursoMultimedia.path,
        'FILE',
        ' ',
        'Visualización Del Archivo',
        'Visualización Del Archivo',
        'Visualización Del Archivo'
      )
      .toPromise();
    const objectUrl = URL.createObjectURL(data); // Genera una URL segura
    this.safeFileUrl =
      this.sanitizer.bypassSecurityTrustResourceUrl(objectUrl);
    this.spinner = false;
  }

  //Guardar la informacion
  save() {
    if (this.validateForm(this.recursoMultimedia)) {
      this.showDialog = false;
      if (this.selectedFile) {
        this.spinner = true;
        this.recursoMultimedia.nombre =
          this.recursoMultimedia.nombre.toUpperCase();
        this.recursoMultimedia.descripcion =
          this.recursoMultimedia.descripcion.toUpperCase();
        this.recursoRequest.recursoMultimedia = this.recursoMultimedia;

        this.formData.append('request', new Blob([JSON.stringify(this.recursoRequest)], { type: 'application/json' }));
        this.formData.append('file', this.selectedFile);

        this.multimediaResourceService.save(this.formData).subscribe({
          next: (response) => {
            if (response) {
              this.spinner = false;
              this.messageService.add({
                severity: 'success',
                summary: 'Correcto',
                detail: 'Registro Creado!',
              });
              this.selectedFile = null;
              this.loadData(); // Refrescamos los datos de la tabla
            } else {
              this.selectedFile = null;
              this.spinner = false;
              this.showDialog = true;
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: 'El Recurso Multimedia Ya Existe En El Sistema!',
              });
            }
          },
          error: (err) => {
            this.spinner = false;
            this.showDialog = true;
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No Se Pudo Crear El Recurso Multimedia!',
            });
          },
        });
      } else {
        this.spinner = false;
        this.showDialog = true;
        this.messageService.add({
          severity: 'warn',
          summary: 'Llene Todos Los Campos Del Formulario',
          detail: 'Cargue El Archivo',
        });
      }
    }
  }
  //

  //Actualizar la informacion
  update() {
    if (this.validateForm(this.recursoMultimedia)) {
      this.showDialog = false;
      this.spinner = true;
      this.recursoMultimedia.nombre =
        this.recursoMultimedia.nombre.toUpperCase();
      this.recursoMultimedia.descripcion =
        this.recursoMultimedia.descripcion.toUpperCase();
      if (this.selectedFile) {
        this.recursoRequest.recursoMultimedia = this.recursoMultimedia;


        this.formData.append('request', new Blob([JSON.stringify(this.recursoRequest)], { type: 'application/json' }));
        this.formData.append('file', this.selectedFile);

        this.multimediaResourceService
          .update(this.formData)
          .subscribe({
            next: (response) => {
              if (response) {
                this.spinner = false;
                this.messageService.add({
                  severity: 'success',
                  summary: 'Correcto',
                  detail: 'Registro Actualizado!',
                });
                this.selectedFile = null;
                this.loadData(); // Refrescamos los datos de la tabla
              } else {
                this.selectedFile = null;
                this.spinner = false;
                this.showDialog = true;
                this.messageService.add({
                  severity: 'error',
                  summary: 'Error',
                  detail: 'El Recurso Multimedia No Existe En El Sistema!',
                });
              }
            },
            error: (err) => {
              this.spinner = false;
              this.showDialog = true;
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: 'No Se Pudo Actualizar El Recurso Multimedia!',
              });
            },
          });
      } else {
        this.selectedFile = null;
        this.recursoRequest.recursoMultimedia = this.recursoMultimedia;
        this.formData.append('request', new Blob([JSON.stringify(this.recursoRequest)], { type: 'application/json' }));
        this.multimediaResourceService.update(this.formData).subscribe({
          next: (response) => {
            this.spinner = false;
            this.messageService.add({
              severity: 'success',
              summary: 'Se Ha Actualizado El Recurso Multimedia Con Éxito!',
              detail: 'Recurso Multimedia Actualizado!',
            });
            this.loadData(); // Refrescamos los datos de la tabla
          },
          error: (err) => {
            this.spinner = false;
            this.showDialog = true;
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No Se Logro Actualizar El Recurso Multimedia!',
            });
          },
        });
      }
    }
  }
  //

  //Eliminar la informacion
  delete(recursoMultimedia: MultimediaResource) {
    this.recursoMultimedia = recursoMultimedia;
    this.displayModalCancelDocument = true;
  }
  //

  confirmCancelDocument() {
    this.displayModalCancelDocument = false;
    this.spinner = true;
    this.multimediaResourceService.delete(this.recursoMultimedia).subscribe(data => {
      this.spinner = false;
      if (data) {
        this.messageService.add({
          severity: 'success',
          summary: 'Correcto',
          detail: 'Recurso Multimedia Eliminado!',
        });
      } else {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No Se Logro Eliminar El Recurso Multimedia!',
        });
      }
      this.loadData();
    });
  }

  cancelCancelDocument() {
    this.displayModalCancelDocument = false;
    this.messageService.add({
      severity: 'warn',
      summary: 'Cancelado',
      detail: 'Eliminación Cancelada!',
    });
  }

  // Funcion para la validacion del formulario
  validateForm(recursoMultimedia: MultimediaResource) {
    if (
      recursoMultimedia.nombre == null ||
      recursoMultimedia.nombre == undefined
    ) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite El Nombre',
      });
      return false;
    }

    if (
      recursoMultimedia.descripcion == null ||
      recursoMultimedia.descripcion == undefined
    ) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite La Descripción',
      });
      return false;
    }

    return true;
  }

  //Archivo
  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      const validExtensions = ['.pdf', '.PDF'];
      const fileExtension = file.name.split('.').pop();
      this.recursoMultimedia.extension = fileExtension;
      if (validExtensions.includes(`.${fileExtension}`)) {
        this.selectedFile = file;
      } else {
        alert('Por Favor Seleccione Un Archivo PDF (.pdf o .PDF)');
        this.selectedFile = null;
      }
    }
  }
}
