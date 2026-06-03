import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { MessageService, ConfirmationService, Message } from 'primeng/api';
import { AuthService } from 'src/app/service/auth/auth.service';
import { StorageOrfeoService } from 'src/app/service/storageOrfeo/storage-orfeo.service';

@Component({
  selector: 'app-viewer-orfeo',
  templateUrl: './viewer-orfeo.component.html',
  styleUrls: ['./viewer-orfeo.component.css'],
  providers: [MessageService, ConfirmationService]
})
export class ViewerOrfeoComponent implements OnInit, OnDestroy {

  @Input() path: string | null = null;

  // Variables para el contenido
  pdfSrc: any = null;      // ng2-pdf-viewer acepta string (url)
  imageSrc: any = null;    

  watermarkText: string = '';
  esPdf = false;
  esImagen = false;

  // Variables del modal y mensajes
  isModalOpen: boolean = false;
  msgs: Message[] = [];

  // Grid de marcas de agua (20 repeticiones)
  watermarkRepeats: number[] = Array(20).fill(0);

  // Control de memoria
  private objectUrl: string | null = null;

  constructor(
    private storageOrfeoService: StorageOrfeoService,
    private sanitizer: DomSanitizer,
    private authService: AuthService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
  ) { }

  ngOnInit() {
    const userInfo = this.authService.getUserInfo();
    if (userInfo) {
      this.watermarkText = userInfo.username || '';
    }
    this.loadDocument();
  }

  ngOnDestroy(): void {
    // Liberar memoria
    if (this.objectUrl) {
      URL.revokeObjectURL(this.objectUrl);
      this.objectUrl = null;
    }
    this.pdfSrc = null;
    this.imageSrc = null;
  }

  private loadDocument() {
    try {
      if (this.path) {
        this.storageOrfeoService.getFile(this.path, 'Visualización De Documento Por Usuario Por Medio De Información', this.watermarkText, 'Visualización De Documento Por Usuario Por Medio De Información').subscribe(blob => {
          if (blob) {
            const contentType = blob.type;

            // Limpiar URL previa si existe
            if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
            
            // Creamos la URL una sola vez
            this.objectUrl = URL.createObjectURL(blob);

            if (contentType === 'application/pdf') {
              this.esPdf = true;
              this.esImagen = false;
              // OPTIMIZACIÓN: Usamos la URL creada en lugar del blob directo
              this.pdfSrc = this.objectUrl; 
            } else if (contentType.startsWith('image/')) {
              this.esPdf = false;
              this.esImagen = true;
              // Para imagen usamos sanitizer
              this.imageSrc = this.sanitizer.bypassSecurityTrustResourceUrl(this.objectUrl);
            } else {
              this.messageService.add({
                severity: 'warn',
                summary: 'Error',
                detail: 'Formato de archivo no soportado o no disponible',
              });
            }
          }
        });
      }
    } catch (error) {
      console.error('Error al obtener el archivo:', error);
    }
  }

  // --- Lógica del Modal de Descarga (Intacta) ---
  openModal() {
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

  handleFormValid(isValid: boolean) { }

  handleFormValues(values: { why: string; forWhom: string; forWhat: string }) {
    this.storageOrfeoService.getFile(
      this.path,
      "El Usuario Descargo El Documento Por Qué: "+values.why,
      values.forWhom,
      values.forWhat
    )
      .subscribe((data) => {
        if (data) {
          const link = document.createElement('a');
          link.href = window.URL.createObjectURL(data);

          const ext = data.type === 'application/pdf' ? '.pdf' : '.png';
          link.download = 'doc_orfeo_' + new Date().getTime() + ext;

          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } else {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo descargar el archivo' });
        }
      });
    this.closeModal();
  }
}