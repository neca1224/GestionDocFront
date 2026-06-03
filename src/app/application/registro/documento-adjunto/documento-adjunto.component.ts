import { AttachedDocumentService } from './../../../service/attachedDocument/attached-document.service';
import { AttachedDocument } from './../../../models/attachedDocument/attachedDocument.model';
import { Document } from './../../../models/document/document.model';
import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { DocumentoAdjuntoRequest } from '../../dto/documentoAdjunto/DocumentoAdjuntoRequest';
import { MessageService, ConfirmationService, Message } from 'primeng/api';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { StorageService } from 'src/app/service/storage/storage.service';
import { UtilService } from 'src/app/service/util/util.service';
import { AuthService } from 'src/app/service/auth/auth.service';
import { forkJoin } from 'rxjs';
import { UserInfoResponseDTO } from '../../dto/auth/user-info-response-dto';

@Component({
  selector: 'app-documento-adjunto',
  templateUrl: './documento-adjunto.component.html',
  styleUrls: ['./documento-adjunto.component.css'],
  providers: [MessageService, ConfirmationService],
})
export class DocumentoAdjuntoComponent implements OnInit {
  @Input('documento') documento: Document = new Document();
  @Input('disabled') disabled: boolean = false;

  documentoAdjuntos: AttachedDocument[] = [];
  headerText: string = 'Documentos Adjuntos:';
  uploadedFiles: any[] = [];
  maxFileSize: number = 200000000;
  multiple: boolean = true;
  showUploadButton: boolean = true;
  showCancelButton: boolean = true;
  documentoAdjunto: DocumentoAdjuntoRequest = new DocumentoAdjuntoRequest();
  accept: string = '.pdf, .PDF';
  // variable para obtener la informacion del usuario
  userInfo: UserInfoResponseDTO | null;
  userSessionName: string = "";
  userSessionId: number = null;
  fileBase64: string | null = null;
  safeFileUrl: SafeResourceUrl | null = null;
  watermarkText: string = '';
  viewModalAdjunto: boolean = false;
  spinner: boolean = false;
  formData = new FormData();

  activo = true;

  // variable para los mensajes de alerta
  msgs: Message[] = [];

  constructor(
    private attachedDocumentService: AttachedDocumentService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private storageService: StorageService,
    private sanitizer: DomSanitizer,
    private authService: AuthService
  ) {
    if (this.userInfo?.id !== undefined || this.userInfo?.id !== null) {
      this.userInfo = authService.getUserInfo();
      this.userSessionName = this.userInfo ? this.userInfo.username : '';
      this.userSessionId = this.userInfo ? this.userInfo.id : null;
    }
  }

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    if (this.documento.id) {
      this.spinner = true;
      this.attachedDocumentService
        .getAll(this.documento.id)
        .subscribe((data) => {
          this.documentoAdjuntos = data;
          this.spinner = false;
        });
    }
  }

  // Metodo para guardar los archivos
  onFileUploadClicked(event: { files: Blob[] }) {
    this.uploadedFiles = event.files;
    this.showUploadButton = false;
    this.showCancelButton = false;

    this.spinner = true;

    const uploadRequests$ = [];

    this.uploadedFiles.forEach((file) => {
      this.formData = new FormData();

      let request: DocumentoAdjuntoRequest = new DocumentoAdjuntoRequest();
      let docAdj: AttachedDocument = new AttachedDocument();
      docAdj.documento = this.documento;
      docAdj.nombre = file.name;
      docAdj.tamano = file.size;
      docAdj.tipo = file.type;
      request.documentoAdjunto = docAdj;

      this.formData.append('request', new Blob([JSON.stringify(request)], { type: 'application/json' }));
      this.formData.append('file', file);

      const upload$ = this.attachedDocumentService.save(this.formData);
      uploadRequests$.push(upload$);
    });

    forkJoin(uploadRequests$).subscribe({
      next: (responses) => {
        setTimeout(() => {
          this.messageService.add({
            severity: 'success',
            summary: 'Guardado',
            detail: 'Todos los documentos se cargaron correctamente',
          });
        }, 100);
        this.loadData();
      },
      error: (error) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error al guardar documentos',
          detail: 'Hubo un problema al cargar los documentos. Intente nuevamente.',
        });
      },
      complete: () => {
        this.uploadedFiles = [];
        this.showUploadButton = true;
        this.showCancelButton = true;
        this.reiniciar();
        this.spinner = false;
      }
    });
  }
  //

  reiniciar() {
    this.activo = false;

    setTimeout(() => {
      this.activo = true;
    }, 0);
  }

  // Metodo para cargar un archivo
  onSelectFile(event: { files: FormData[] }) {
    this.uploadedFiles = event.files;
  }
  //

  // Descargar del documento adjunto
  download(documento: AttachedDocument) {
    this.spinner = true;
    this.attachedDocumentService.download(documento.id).subscribe((data) => {
      const url = window.URL.createObjectURL(data);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'file.pdf';
      a.click();
      window.URL.revokeObjectURL(url);
      this.spinner = false;
    });
  }
  //

  // Eliminar el documento adjunto
  delete(documento: AttachedDocument) {
    this.spinner = true;
    if (documento.usuarioCrea.id == this.userSessionId) {
      this.attachedDocumentService.delete(documento).subscribe((data) => {
        this.loadData();
        this.spinner = false;
        this.messageService.add({
          severity: 'success',
          summary: 'Eliminado',
          detail: 'Documento Eliminado Con Exito',
        });
      });
    } else {
      this.spinner = false;
      this.messageService.add({
        severity: 'warn',
        summary: 'No Tienes Permiso Para Eliminar Este Documento Adjunto',
        detail:
          'Solo El Usuario Que Cargo El Documento Adjunto Puede Eliminarlo',
      });
    }
  }
  //

  // Cargar el documento PDF y generar la URL segura
  async viewDocument(docAdj: AttachedDocument): Promise<void> {
    this.spinner = true;
    try {
      let data = await this.storageService
        .getFile(
          docAdj.path,
          'FILE',
          ' ',
          'Visualización De Documento Adjunto Por Usuario Por Medio De Información - ' + docAdj.nombre,
          'Visualización De Documento Adjunto Por Usuario Por Medio De Información - ' + docAdj.nombre,
          'Visualización De Documento Adjunto Por Usuario Por Medio De Información - ' + docAdj.nombre,
          this.documento.radicado != null ? this.documento.id : null
        )
        .toPromise();

      if (data) {
        this.watermarkText = this.userSessionName;
        const objectUrl = URL.createObjectURL(data); // Genera una URL segura
        this.safeFileUrl =
          this.sanitizer.bypassSecurityTrustResourceUrl(objectUrl);
        this.spinner = false;
        this.viewModalAdjunto = true;
      } else {
        this.spinner = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Documento Adjunto Corrupto',
          detail:
            'El Documento Adjunto Se Encontra Corrupto Para Su Visualización',
        });
      }
    } catch (error) {
      this.spinner = false;
      this.messageService.add({
        severity: 'warn',
        summary:
          'No Se Logro Consultar El Documento Adjunto No Se Encuentra En El Sistema',
        detail: 'Si Error Persiste Contacte Con El Administrador Del Sistema',
      });
    }
  }
}
