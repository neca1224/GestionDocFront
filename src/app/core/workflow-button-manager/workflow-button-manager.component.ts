import { Document } from './../../models/document/document.model';
import { Button } from './../../models/button/button.model';
import { InstanceProcess } from 'src/app/models/instanceProcess/instance-process.model';
import { ButtonManagerService } from './../../service/button-manager/button-manager.service';
import { DocumentoService } from './../../service/documento/documento.service';
import { Component, OnInit, Input } from '@angular/core';
import { DocumentoRequest } from 'src/app/application/dto/documento/DocumentoRequest';
import { Process } from 'src/app/models/process/process.model';
import { DataSharedService } from 'src/app/service/dataShared/data-shared.service';
import {
  MessageService,
  ConfirmationService,
  Message,
  ConfirmEventType,
} from 'primeng/api';
import { DocumentoResponse } from 'src/app/application/dto/documento/DocumentoResponse';
import { User } from 'src/app/models/user/user.model';
import { Router } from '@angular/router';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';
import { UserService } from 'src/app/service/user/user.service';
import { UsersDocumentPhysicalService } from 'src/app/service/usersDocumentPhysical/users-document-physical.service';
import { UsersDocumentPhysical } from 'src/app/models/usersDocumentPhysical/users-document-physical';
import { UserPositionService } from 'src/app/service/userPosition/user-position.service';
import { Position } from 'src/app/models/position/position.model';
import { DocumentOrganization } from 'src/app/models/documentOrganization/document-organization.model';
import { AuthService } from 'src/app/service/auth/auth.service';

@Component({
  selector: 'app-workflow-button-manager',
  templateUrl: './workflow-button-manager.component.html',
  styleUrls: ['./workflow-button-manager.component.css'],
  providers: [MessageService, ConfirmationService],
})
export class WorkflowButtonManagerComponent implements OnInit {
  @Input() documentData: File;
  @Input() documentMan: File;
  @Input() documento: Document = new Document();
  @Input() extension: string;

  // variable para el modal de usuarios
  displayModalUser: boolean;

  // variable para el modal de recoger firma en internos man
  displayModalCollectSignature: boolean;

  // variable para el modal de anular documento
  displayModalCancelDocument: boolean;

  // variable para habilitar o no los botones
  validateUserAsigned: boolean = true;

  //spinner
  spinner: boolean = false;

  hiddenSave = true;
  //componente de usuarios favoritos
  componentUsuFav: boolean = true;

  // objetos vacios
  user: User = null;
  userPosition: Position = new Position();
  proceso: Process = new Process();
  userAsigned: User = new User();
  userPositions: Position[] = [];
  button: Button = new Button();
  documentoRequest: DocumentoRequest = new DocumentoRequest();
  documentoResponse: DocumentoResponse = new DocumentoResponse();
  instanceProcess: InstanceProcess = new InstanceProcess();
  documentOrganization: DocumentOrganization = new DocumentOrganization();

  dialogUserAsigned: boolean = false;
  dialogExpedientes: boolean = false;
  showButtonUpdate: boolean = true;
  showButtonRadicado: boolean = true;
  hiddenButton: boolean = false;
  hiddenButtonsIsCopy: boolean = false;
  isFirma: boolean = false;

  // variables para los objetos en arreglo
  userModel: User[] = [];
  userSelected: User[] = [];
  buttons: Button[] = [];

  // variable para los mensajes de alerta
  msgs: Message[] = [];

  isLoading = false;

  formData = new FormData();

  constructor(
    private userService: UserService,
    private documentoService: DocumentoService,
    private usersDocumentPhysicalService: UsersDocumentPhysicalService,
    private userPositionService: UserPositionService,
    private buttonManagerService: ButtonManagerService,
    private dataShared: DataSharedService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private router: Router,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    if (this.dataShared.getProcess().id) {
      this.proceso = this.dataShared.getProcess();
    } else if (localStorage.getItem('process')) {
      this.proceso = JSON.parse(localStorage.getItem('process'));
    }

    if (this.dataShared.getDocument().id) {
      this.documento = this.dataShared.getDocument();
    } else if (localStorage.getItem('document')) {
      this.documento = JSON.parse(localStorage.getItem('document'));
    }

    if (this.dataShared.getInstanceProcess().id) {
      this.instanceProcess = this.dataShared.getInstanceProcess();
      this.loadData();
    } else if (localStorage.getItem('instanceDocument')) {
      this.instanceProcess = JSON.parse(
        localStorage.getItem('instanceDocument')
      );
      this.loadData();
    }
  }

  loadData() {
    if (
      this.instanceProcess.usuarioAsignado.username ===
      this.authService.getUserInfo().username &&
      this.instanceProcess.estado
    ) {
      let indicativo = this.instanceProcess.procesoEstado.indicativo;
      this.spinner = true;

      this.buttonManagerService
        .getByProcessState(this.instanceProcess.procesoEstado.id)
        .subscribe((data) => {
          this.buttons = data;
          this.spinner = false;
          this.hiddenSave = false;
        });
    } else {
      // Se valida que el documento tenga radicado
      if (this.documento.radicado) {
        this.validateUserAsigned = false; // Aqui se ocultan los botones
      } else {
        this.router.navigate([UrlPaths.PRIVATE_BANDEJAS]);
      }
    }
  }

  event(button: Button) {
    this.button = button;
    if (button.openDialog) {
      if (button.text === "Solicitar firma") {
        this.isFirma = true;
      }else{
        this.isFirma = false;
      }
      this.dialogUserAsigned = true; // Mostramos el modal para seleccionar el usuario a asignar
    } else if (button.usersParticipateDialog) {
      this.displayModalUser = true;
      this.spinner = true;
      this.getUsuariosActivos();
    } else if (button.collectSignatureDialog) {
      this.displayModalCollectSignature = true;
      this.spinner = true;
      this.getUsuariosActivos();
    } else if (button.openDialogExpedientes) {
      if (this.button.text == 'Archivar' && (this.documento?.trd == null) ) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Llene Todos Los Campos Del Formulario',
          detail: 'Debe Seleccionar La Trd Del Documento Para Archivarlo',
        });
      } else {
        this.dialogExpedientes = true;
      }
    } else {
      this.update(); // Sino actualizamos normal el documento
    }
  }

  getUsuariosActivos() {
    this.userService.getAllActiveUsers().subscribe((response) => {
      this.userModel = response;
      this.spinner = false;
    });
  }

  onUserChange($event) {
    this.loadPositions(this.user);
  }

  loadPositions(user: User) {
    this.userPositionService.getAllByUsuario(user.id).subscribe((data) => {
      this.userPositions = data;
    });
  }

  confirmCancelDocument() {
    this.messageService.add({
      severity: 'success',
      summary: 'Confirmado',
      detail: 'El Usuario Ha Sido Anulado',
    });

    this.displayModalCancelDocument = false;
    this.executeUpdateFlow();
  }

  cancelCancelDocument() {
    this.messageService.add({
      severity: 'warn',
      summary: 'Cancelado',
      detail: 'La Anulacion Ha Sido Cancelada',
    });

    this.displayModalCancelDocument = false;
  }

  buttonDeleteCopy() {
    this.button.text = 'Borrar Documento';
    this.update();
  }

  //Metodo para actualizar
  update() {
    this.isLoading = true;
    this.showButtonUpdate = false;
    this.instanceProcess.documento = this.documento; // Documento seteado la instancia del proceso
    this.documentoResponse.button = this.button; // Boton seleccionado
    this.documentoResponse.procesoInstancia = this.instanceProcess; // Proceso instancia
    this.documentoResponse.procesoInstancia.documento.dependenciasDestino =
      this.documento.dependenciasDestino; // Proceso instancia

    if (this.documentoResponse.button.cancelDocumentDialog == true) {
      this.displayModalCancelDocument = true;
    } else {
      this.executeUpdateFlow();
    }
  }

  executeUpdateFlow() {
    if (this.validateForm(this.instanceProcess.documento)) {
      this.hiddenButton = true;
      switch (this.instanceProcess.proceso.indicativo) {
        case '1':
          // RADICACION DE SALIDA
          this.updateDocument();
          break;
        case '2':
          // RADICACION DE SALIDA
          this.updateDocumentPhysical();
          break;
        case '3':
          // RADICACION INTERNA
          this.updateDocument();
          break;
        case '4':
          // RADICACION DE ACTOS ADMINISTRATIVOS
          this.updateDocumentPhysical();
          break;
        case '5':
          // RADICACION INTERNA MANUSCRITA
          this.documentoResponse.procesoInstancia.documento.firma = this.user;
          this.documentoResponse.procesoInstancia.documento.cargoAsignado =
            this.userPosition;
          this.updateDocument();
          break;
      }
    }
  }

  updateDocumentPhysical() {
    if (this.dataShared.getDocument().id != null) {
      this.instanceProcess.documento = this.dataShared.getDocument();
    }

    if (this.documentOrganization && Object.keys(this.documentOrganization).length > 0) {
      const safeIdExp = this.documentOrganization.id;
      this.documentoResponse.expedienteId = safeIdExp;
    }

    if ((this.instanceProcess.procesoEstado.indicativo == "2EE" || this.instanceProcess.procesoEstado.indicativo == "4DF") && (this.documentData == null || this.documentData == undefined) && (this.documento.path == null)) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Cargue El Documento Pdf',
        detail: 'Debe Cargar El Documento Pdf Para Poder Continuar',
      });
      this.hiddenButton = false;
      this.showButtonUpdate = true;
    } else {
      //Cuando no se carga el archivo
      if (this.documentData == null || this.documentData == undefined) {
        this.spinner = true;

        this.formData.delete('request');
        this.formData.delete('file');
        this.formData.delete('fileMan');

        this.formData.append('request', new Blob([JSON.stringify(this.documentoResponse)], { type: 'application/json' }));

        this.documentoService.update(this.formData).subscribe({
          next: (response) => {
            if (response) {
              this.spinner = false;
              this.messageService.add({
                severity: this.button.severity,
                summary: this.button.summary,
                detail: this.button.detail,
              });
              this.dataShared.setInstanceProcess(response.procesoInstancia);
              this.dataShared.setDocument(response.procesoInstancia.documento);

              // Actualizar localStorage
              localStorage.setItem('document', JSON.stringify(response.procesoInstancia.documento));
              localStorage.setItem('instanceDocument', JSON.stringify(response.procesoInstancia));

              // Si es el botón "Guardar", solo recargar datos sin salir de la pantalla
              if (this.button.text === 'Guardar') {
                this.documento = response.procesoInstancia.documento;
                this.instanceProcess = response.procesoInstancia;
                this.hiddenButton = false;
                this.showButtonUpdate = true;
              } else if ((this.instanceProcess.procesoEstado.indicativo === '5DF' || 
                  this.instanceProcess.procesoEstado.indicativo === '6DF' || 
                  this.instanceProcess.procesoEstado.indicativo === '2EE' || 
                  this.instanceProcess.procesoEstado.indicativo === '3EE') && (this.documentData != null || this.documentData != undefined)
              ) {
                setTimeout(() => {
                  this.router.navigate([UrlPaths.PRIVATE_BANDEJAS]);
                }, 900);
              } else {
                setTimeout(() => {
                  this.reloadComponent();
                }, 900);
              }
            } else {
              this.spinner = false;
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail:
                  'El Documento Cargado No Corresponde A Ninguna Plantilla Del Sistema',
              });
              this.hiddenButton = false;
              this.showButtonUpdate = true;
            }
          },
          error: (err) => {
            this.spinner = false;
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No Se Logro Guardar El Documento',
            });
            this.hiddenButton = false;
            this.showButtonUpdate = true;
          },
        });

        this.spinner = true;
        this.userSelected.forEach((user) => {
          let documentPhysical = new UsersDocumentPhysical();

          documentPhysical.documento = this.documento;
          documentPhysical.usuarioParticipa = user;
          this.usersDocumentPhysicalService.save(documentPhysical).subscribe({
            next: (response) => {
              if (response) {
                this.spinner = false;
              } else {
                this.spinner = false;
                this.messageService.add({
                  severity: 'error',
                  summary: 'Error',
                  detail:
                    'No Se Logro Asignar Los Usuarios Seleccionados Al Documento',
                });
              }
            },
            error: (err) => {
              this.spinner = false;
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail:
                  'No Se Logro Asignar Los Usuarios Seleccionados Al Documento',
              });
            },
          });
        });
      } else {
        //Cuando se carga el archivo
        this.spinner = true;
        this.documentoResponse.procesoInstancia.documento.extension =
          this.extension;

        this.formData.delete('request');
        this.formData.delete('file');
        this.formData.delete('fileMan');

        this.formData.append('request', new Blob([JSON.stringify(this.documentoResponse)], { type: 'application/json' }));
        this.formData.append('file', this.documentData);

        this.documentoService.update(this.formData).subscribe({
          next: (response) => {
            if (response) {
              this.spinner = false;
              this.messageService.add({
                severity: this.button.severity,
                summary: this.button.summary,
                detail: this.button.detail,
              });
              this.dataShared.setInstanceProcess(response.procesoInstancia);
              this.dataShared.setDocument(
                response.procesoInstancia.documento
              );

              // Actualizar localStorage
              localStorage.setItem('document', JSON.stringify(response.procesoInstancia.documento));
              localStorage.setItem('instanceDocument', JSON.stringify(response.procesoInstancia));

              // Si es el botón "Guardar", solo recargar datos sin salir de la pantalla
              if (this.button.text === 'Guardar') {
                this.documento = response.procesoInstancia.documento;
                this.instanceProcess = response.procesoInstancia;
                this.hiddenButton = false;
                this.showButtonUpdate = true;
              } else {
                setTimeout(() => {
                  this.reloadComponent();
                }, 500);
              }
            } else {
              this.spinner = false;
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail:
                  'El Documento Cargado No Corresponde A Ninguna Plantilla Del Sistema',
              });
              this.hiddenButton = false;
              this.showButtonUpdate = true;
            }
          },
          error: (err) => {
            this.spinner = false;
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No Se Logro Guardar El Documento',
            });
            this.hiddenButton = false;
            this.showButtonUpdate = true;
          },
        });
      }
    }
  }

  updateDocument() {
    if (this.dataShared.getDocument().id != null) {
      this.instanceProcess.documento = this.dataShared.getDocument();
    }

    if (this.documentOrganization && Object.keys(this.documentOrganization).length > 0) {
      const safeIdExp = this.documentOrganization.id;
      this.documentoResponse.expedienteId = safeIdExp;
    }

    // Validación documentos manuscritos - cargue del pdf
    if ((this.instanceProcess.procesoEstado.indicativo == "7DIM") && (this.documentMan == null || this.documentMan == undefined) && (this.documento.pathManuscrito == null)) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Cargue El Documento Pdf',
        detail: 'Debe Cargar El Documento Pdf Para Poder Continuar',
      });
      this.hiddenButton = false;
      this.showButtonUpdate = true;
    } else {
      //Ninguna modificacion al archivo cargado
      if (this.documentData == null || this.documentData == undefined) {
        this.spinner = true;

        this.formData.delete('request');
        this.formData.delete('file');
        this.formData.delete('fileMan');

        this.formData.append('request', new Blob([JSON.stringify(this.documentoResponse)], { type: 'application/json' }));

        this.documentoService.update(this.formData).subscribe({
          next: (response) => {
            if (response) {
              this.dataShared.setInstanceProcess(response.procesoInstancia);
              this.dataShared.setDocument(response.procesoInstancia.documento);

              // Actualizar localStorage
              localStorage.setItem('document', JSON.stringify(response.procesoInstancia.documento));
              localStorage.setItem('instanceDocument', JSON.stringify(response.procesoInstancia));

              this.messageService.add({
                severity: this.button.severity,
                summary: this.button.summary,
                detail: this.button.detail,
              });

              // Si es el botón "Guardar", solo recargar datos sin salir de la pantalla
              if (this.button.text === 'Guardar') {
                this.documento = response.procesoInstancia.documento;
                this.instanceProcess = response.procesoInstancia;
                this.hiddenButton = false;
                this.showButtonUpdate = true;
                this.spinner = false;
              } else {
                setTimeout(() => {
                  this.router.navigate([UrlPaths.PRIVATE_BANDEJAS]);
                }, 900);
                this.spinner = false;
              }
            } else {
              this.spinner = false;
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail:
                  'El Documento Cargado No Corresponde A Ninguna Plantilla Del Sistema',
              });
              this.hiddenButton = false;
              this.showButtonUpdate = true;
            }
          },
          error: (err) => {
            this.spinner = false;
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No Se Logro Guardar El Documento',
            });
            this.hiddenButton = false;
            this.showButtonUpdate = true;
          },
        });

        if (this.documentMan != null || this.documentMan != undefined) {
          //Cuando se cargo un nuevo archivo
          this.spinner = true;

          this.formData.delete('request');
          this.formData.delete('file');
          this.formData.delete('fileMan');

          this.formData.append('request', new Blob([JSON.stringify(this.documentoResponse)], { type: 'application/json' }));
          this.formData.append('fileMan', this.documentMan);
          this.documentoService.update(this.formData).subscribe({
            next: (response) => {
              if (response) {
                this.spinner = false;
                this.messageService.add({
                  severity: this.button.severity,
                  summary: this.button.summary,
                  detail: this.button.detail,
                });
                this.dataShared.setInstanceProcess(response.procesoInstancia);
                this.dataShared.setDocument(
                  response.procesoInstancia.documento
                );

                // Actualizar localStorage
                localStorage.setItem('document', JSON.stringify(response.procesoInstancia.documento));
                localStorage.setItem('instanceDocument', JSON.stringify(response.procesoInstancia));

                // Si es el botón "Guardar", solo recargar datos sin salir de la pantalla
                if (this.button.text === 'Guardar') {
                  this.documento = response.procesoInstancia.documento;
                  this.instanceProcess = response.procesoInstancia;
                  this.hiddenButton = false;
                  this.showButtonUpdate = true;
                } else {
                  setTimeout(() => {
                    this.reloadComponent();
                  }, 500);
                }
              } else {
                this.spinner = false;
                this.messageService.add({
                  severity: 'error',
                  summary: 'Error',
                  detail: 'El Documento Cargado No Corresponde A Un Pdf',
                });
                this.hiddenButton = false;
                this.showButtonUpdate = true;
              }
            },
            error: (err) => {
              this.spinner = false;
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: 'No Se Logro Guardar El Documento',
              });
              this.hiddenButton = false;
              this.showButtonUpdate = true;
            },
          });
        }


      } else {
        //Cuando se cargo un nuevo archivo
        this.spinner = true;

        this.formData.delete('request');
        this.formData.delete('file');
        this.formData.delete('fileMan');

        this.formData.append('request', new Blob([JSON.stringify(this.documentoResponse)], { type: 'application/json' }));
        this.formData.append('file', this.documentData);

        this.documentoService.update(this.formData).subscribe({
          next: (response) => {
            if (response) {
              this.spinner = false;
              this.messageService.add({
                severity: this.button.severity,
                summary: this.button.summary,
                detail: this.button.detail,
              });
              this.dataShared.setInstanceProcess(response.procesoInstancia);
              this.dataShared.setDocument(
                response.procesoInstancia.documento
              );

              // Actualizar localStorage
              localStorage.setItem('document', JSON.stringify(response.procesoInstancia.documento));
              localStorage.setItem('instanceDocument', JSON.stringify(response.procesoInstancia));

              // Si es el botón "Guardar", solo recargar datos sin salir de la pantalla
              if (this.button.text === 'Guardar') {
                this.documento = response.procesoInstancia.documento;
                this.instanceProcess = response.procesoInstancia;
                this.hiddenButton = false;
                this.showButtonUpdate = true;
              } else {
                setTimeout(() => {
                  this.reloadComponent();
                }, 500);
              }
            } else {
              this.spinner = false;
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail:
                  'El Documento Cargado No Corresponde A Ninguna Plantilla Del Sistema',
              });
              this.hiddenButton = false;
              this.showButtonUpdate = true;
            }
          },
          error: (err) => {
            this.spinner = false;
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No Se Logro Guardar El Documento',
            });
            this.hiddenButton = false;
            this.showButtonUpdate = true;
          },
        });

        if (this.documentMan != null || this.documentMan != undefined) {
          //Cuando se cargo un nuevo archivo
          this.spinner = true;

          this.formData.delete('request');
          this.formData.delete('file');
          this.formData.delete('fileMan');

          this.formData.append('request', new Blob([JSON.stringify(this.documentoResponse)], { type: 'application/json' }));
          this.formData.append('fileMan', this.documentMan);
          this.documentoService.update(this.formData).subscribe({
            next: (response) => {
              if (response) {
                this.spinner = false;
                this.messageService.add({
                  severity: this.button.severity,
                  summary: this.button.summary,
                  detail: this.button.detail,
                });
                this.dataShared.setInstanceProcess(response.procesoInstancia);
                this.dataShared.setDocument(
                  response.procesoInstancia.documento
                );

                // Actualizar localStorage
                localStorage.setItem('document', JSON.stringify(response.procesoInstancia.documento));
                localStorage.setItem('instanceDocument', JSON.stringify(response.procesoInstancia));

                // Si es el botón "Guardar", solo recargar datos sin salir de la pantalla
                if (this.button.text === 'Guardar') {
                  this.documento = response.procesoInstancia.documento;
                  this.instanceProcess = response.procesoInstancia;
                  this.hiddenButton = false;
                  this.showButtonUpdate = true;
                } else {
                  setTimeout(() => {
                    this.reloadComponent();
                  }, 500);
                }
              } else {
                this.spinner = false;
                this.messageService.add({
                  severity: 'error',
                  summary: 'Error',
                  detail: 'El Documento Cargado No Corresponde A Un Pdf',
                });
                this.hiddenButton = false;
                this.showButtonUpdate = true;
              }
            },
            error: (err) => {
              this.spinner = false;
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: 'No Se Logro Guardar El Documento',
              });
              this.hiddenButton = false;
              this.showButtonUpdate = true;
            },
          });
        }
      }
    }
  }

  // Metodo utilizado en caso de que se registre un documento por primera vez
  save() {
    this.documento = this.dataShared.getDocument();
    if (this.validateForm(this.documento)) {
      this.hiddenButton = true;
      switch (this.proceso.indicativo) {
        case '1':
          // RADICACION DE SALIDA
          this.saveDocument();
          break;
        case '2':
          // RADICACION DE ENTRADA
          this.saveDocumentPhysical();
          break;
        case '3':
          // RADICACION INTERNA
          this.saveDocument();
          break;
        case '4':
          // RADICACION DE ACTOS ADMINISTRATIVOS
          this.saveDocumentPhysical();
          break;
        case '5':
          // RADICACION INTERNA MANUSCRITA
          this.saveDocument();
          break;
      }
    }
  }

  saveDocumentPhysical() {
    this.spinner = true;
    this.documentoRequest.documento = this.documento;
    this.documentoRequest.proceso = this.proceso;

    this.formData.delete('request');
    this.formData.delete('file');
    this.formData.delete('fileMan');

    this.formData.append('request', new Blob([JSON.stringify(this.documentoRequest)], { type: 'application/json' }));
    this.documentoService.save(this.formData).subscribe({
      next: (response) => {
        if (response) {
          this.spinner = false;
          this.messageService.add({
            severity: 'success',
            summary: 'Guardado',
            detail: 'Documento Guardado',
          });
          this.dataShared.setInstanceProcess(response.procesoInstancia);
          this.dataShared.setDocument(response.documento);
          this.dataShared.setProcess(response.proceso);
          setTimeout(() => {
            this.reloadComponent();
          }, 500);
        } else {
          this.spinner = false;
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail:
              'El Documento Cargado No Corresponde A Ninguna Plantilla Del Sistema',
          });
          this.hiddenButton = false; // Habilitamos nuevamente el boton de "Guardar"
        }
      },
      error: (err) => {
        this.spinner = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No Se Logro Registrar El Documento',
        });
        this.hiddenButton = false;
      },
    });
  }

  saveDocument() {
    if (this.documentData == null || this.documentData == undefined) {
      this.messageService.add({
        severity: 'info',
        summary: 'Información',
        detail: 'Carga La Plantilla Office Word',
      });
      this.hiddenButton = false; // Habilitamos nuevamente el boton de "Guardar"
    } else {
      this.spinner = true;
      this.documentoRequest.documento = this.documento;
      this.documentoRequest.proceso = this.proceso;

      this.formData.delete('request');
      this.formData.delete('file');
      this.formData.delete('fileMan');

      this.formData.append('request', new Blob([JSON.stringify(this.documentoRequest)], { type: 'application/json' }));
      this.formData.append('file', this.documentData);

      this.documentoService.save(this.formData).subscribe({
        next: (response) => {
          if (response) {
            this.spinner = false;
            this.messageService.add({
              severity: 'success',
              summary: 'Guardado',
              detail: 'Documento Guardado',
            });
            this.dataShared.setInstanceProcess(response.procesoInstancia);
            this.dataShared.setDocument(response.documento);
            this.dataShared.setProcess(response.proceso);
            setTimeout(() => {
              this.reloadComponent();
            }, 500);
          } else {
            this.spinner = false;
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail:
                'El Documento Cargado No Corresponde A Ninguna Plantilla Del Sistema',
            });
            this.hiddenButton = false;
          }
        },
        error: (err) => {
          this.spinner = false;
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No Se Logro Registrar El Documento',
          });
          this.hiddenButton = false;
        },
      });
    }
  }

  userAsignedSelected(event) {
    this.showButtonUpdate = false;
    this.instanceProcess.usuarioAsignado = event;
    this.instanceProcess.documento = this.documento;
    this.dataShared.setInstanceProcess(this.instanceProcess);
  }

  usersSelectedModal(event) {
    this.showButtonRadicado = false;
    this.instanceProcess.usuarioAsignado = event;
  }

  expedienteSelected(event) {
    if (event !== null || event !== undefined) {
      this.documentOrganization = event;
    }
  }

  // Funcion para validar el formulario
  validateForm(documento: Document): boolean {
    console.log("Button: ", this.button);
    if(documento.docRelated != null && documento.docRelated != undefined && this.button.text == 'Anular'){
      return true;
    }else{
      // RADICACION DE SALIDA
    if (this.proceso.indicativo == '1') {
      if (
        documento.nombreAutorExterno == null ||
        documento.nombreAutorExterno == undefined
      ) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Llene Todos Los Campos Del Formulario',
          detail: 'Establezca El Nombre Del Destinatario',
        });
        return false;
      }

      if (
        documento.cargoExterno == null ||
        documento.cargoExterno == undefined
      ) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Llene Todos Los Campos Del Formulario',
          detail: 'Establezca El Título O Cargo Del Destinatario',
        });
        return false;
      }
    }

    // RADICACION DE ENTRADA
    if (this.proceso.indicativo == '2') {
      // dependencia destino
      if (documento.dependenciaDestino == null) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Llene Todos Los Campos Del Formulario',
          detail: 'Seleccione La Dependencia De Destino Del Documento',
        });
        return false;
      }
      // destino externo
      if (
        documento.destinoExterno == null ||
        documento.destinoExterno == undefined
      ) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Llene Todos Los Campos Del Formulario',
          detail: 'Seleccione El Destino Externo De Donde Proviene Documento',
        });
        return false;
      }
      // nombre remitente
      if (
        documento.nombreAutorExterno == null ||
        documento.nombreAutorExterno == undefined
      ) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Llene Todos Los Campos Del Formulario',
          detail: 'Establezca El Nombre De Remitente Del Documento',
        });
        return false;
      }
      // cargo remitente
      if (
        documento.cargoExterno == null ||
        documento.cargoExterno == undefined
      ) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Llene Todos Los Campos Del Formulario',
          detail: 'Establezca El Cargo De Remitente Del Documento',
        });
        return false;
      }
      // lugar de emision
      if (
        documento.lugarSuscripcion == null ||
        documento.lugarSuscripcion == undefined
      ) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Llene Todos Los Campos Del Formulario',
          detail:
            'Seleccione El Departamento Y El Municipio De Suscripción Del Documento',
        });
        return false;
      }
      // radicado externo
      if (
        documento.radicadoExterno == null ||
        documento.radicadoExterno == undefined
      ) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Llene Todos Los Campos Del Formulario',
          detail:
            'Establezca El Numero Del Documento O Referencia Del Documento',
        });
        return false;
      }
      // numero de paginas
      if (
        documento.numeroPaginas == null ||
        documento.numeroPaginas == undefined
      ) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Llene Todos Los Campos Del Formulario',
          detail: 'Establezca El Numero De Paginas Del Documento',
        });
        return false;
      }
      // validar que no se pueda entregar sin cargar el documento
      if (
        this.button.text == 'Entregar Documento' &&
        this.documentData == null &&
        documento.id != null &&
        documento.path == null
      ) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Llene Todos Los Campos Del Formulario',
          detail: 'Debe Cargar El Documento Digitalizado',
        });
        return false;
      }
    }

    if (documento.asunto == null || documento.asunto.length < 6) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Establezca El Asunto Del Documento',
      });
      return false;
    }

    if (documento.clasificacion == null) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Establezca El Nivel De Clasificación Del Documento',
      });
      return false;
    }

    if (documento.cargoElabora == null) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Seleccione El Cargo Con El Cual Se Creará El Documento',
      });
      return false;
    }

    // RADICACION INTERNA
    if (this.proceso.indicativo == '3' || this.proceso.indicativo == '5') {
      if (this.instanceProcess.procesoEstado?.indicativo === '8DI' && (documento.trd == null)) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Llene Todos Los Campos Del Formulario',
          detail:
            'Seleccione La Tabla De Retención Documental A La Que Pertenece El Documento',
        });
        return false;
      }

      if (documento.dependenciaDestino == null) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Llene Todos Los Campos Del Formulario',
          detail: 'Seleccione La Dependencia De Destino Del Documento',
        });
        return false;
      }
    }

    // RADICACION DE ACTOS ADMINISTRATIVOS
    if (this.proceso.indicativo == '4') {
      if (documento.descripcion == null || documento.descripcion == undefined) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Llene Todos Los Campos Del Formulario',
          detail: 'Digite La Descripción Del Documento',
        });
        return false;
      }
      if (
        documento.lugarSuscripcion == null ||
        documento.lugarSuscripcion == undefined
      ) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Llene Todos Los Campos Del Formulario',
          detail:
            'Seleccione El Departamento Y El Municipio De Suscripción Del Documento',
        });
        return false;
      }
      if (
        documento.fechaSuscripcion == null ||
        documento.fechaSuscripcion == undefined
      ) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Llene Todos Los Campos Del Formulario',
          detail: 'Seleccione La Fecha De Suscripción Del Documento',
        });
        return false;
      }

      if (
        this.button.text == 'Cargar' &&
        this.documentData == null &&
        documento.id != null &&
        documento.path == null
      ) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Llene Todos Los Campos Del Formulario',
          detail: 'Debe Cargar El Documento Digitalizado',
        });
        return false;
      }

    }

    if (this.instanceProcess.procesoEstado != null) {
      documento = this.dataShared.getDocument();
      if (
        (documento.cargoAsignado == null &&
          this.instanceProcess.procesoEstado.indicativo == '2DI') ||
        (documento.cargoAsignado == null &&
          this.instanceProcess.procesoEstado.indicativo == '6DI') ||
        (documento.cargoAsignado == null &&
          this.instanceProcess.procesoEstado.indicativo == '7DI') ||
        (documento.cargoAsignado == null &&
          this.instanceProcess.procesoEstado.indicativo == '2DE') ||
        (documento.cargoAsignado == null &&
          this.instanceProcess.procesoEstado.indicativo == '6DE') ||
        (documento.cargoAsignado == null &&
          this.instanceProcess.procesoEstado.indicativo == '7DE') ||
        (documento.cargoAsignado == null &&
          this.instanceProcess.procesoEstado.indicativo == '2DIM') ||
        (documento.cargoAsignado == null &&
          this.instanceProcess.procesoEstado.indicativo == '6DIM')
      ) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Llene Todos Los Campos Del Formulario',
          detail: 'Seleccione El Cargo Con El Cual Se Aprobara El Documento',
        });
        return false;
      }
    }

    return true;
    }
  }
  //

  // Recargar el componente
  reloadComponent(){
    const currentUrl = this.router.url;
    this.router.navigateByUrl('/', {skipLocationChange: true}).then(()=>{
      this.router.navigate([currentUrl]);
    });
  }
  //

  // Recargar el componente de usuarios favoritos
  recargarUsuFav(reload: boolean) {
    this.componentUsuFav = false;
    setTimeout(() => {
      this.componentUsuFav = true;
    }, 0);
  }
}
