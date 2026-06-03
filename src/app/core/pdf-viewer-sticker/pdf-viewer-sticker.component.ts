import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { AuthResponseDTO } from 'src/app/application/dto/auth/auth-response-dto';
import { Document } from 'src/app/models/document/document.model';
import { InstanceProcess } from 'src/app/models/instanceProcess/instance-process.model';
import { User } from 'src/app/models/user/user.model';
import { AuthService } from 'src/app/service/auth/auth.service';
import { CryptoService } from 'src/app/service/crypto/crypto-service.service';
import { DataSharedService } from 'src/app/service/dataShared/data-shared.service';
import { StorageService } from 'src/app/service/storage/storage.service';
import { UtilService } from 'src/app/service/util/util.service';

@Component({
  selector: 'app-pdf-viewer-sticker',
  templateUrl: './pdf-viewer-sticker.component.html',
  styleUrls: ['./pdf-viewer-sticker.component.css']
})
export class PdfViewerStickerComponent implements OnInit {

  private document: Document = new Document();
  private instanceProcess: InstanceProcess = new InstanceProcess();
  private user: User = new User();
  fileBase64: string | null = null;
  safeFileUrl: SafeResourceUrl | null = null;
  watermarkText: string = '';

  constructor(
    private storageService: StorageService,
    private dataShared: DataSharedService,
    private util: UtilService,
    private sanitizer: DomSanitizer,
    private cryptoService: CryptoService,
    private authService: AuthService
  ) {}

  async ngOnInit(): Promise<void> {
    try {
      // Inicialización de datos
      if (this.dataShared.getInstanceProcess().id) {
        localStorage.setItem(
          'instanceDocument',
          JSON.stringify(this.dataShared.getInstanceProcess())
        );
      } else if (localStorage.getItem('instanceDocument')) {
        this.dataShared.setInstanceProcess(
          JSON.parse(localStorage.getItem('instanceDocument')!)
        );
      }

      this.user = this.authService.getUserInfo();

      // Cargar datos y documento
      await this.loadData();
      await this.loadDocument();
    } catch (error) {
      console.error('Error Al Cargar Los Datos O Inicializar El Visor:', error);
    }
  }

  // Cargar datos del documento y usuario
  private async loadData(): Promise<void> {
    try {
      this.document = this.dataShared.getInstanceProcess().documento;
      this.instanceProcess = this.dataShared.getInstanceProcess();
      this.user = this.authService.getUserInfo();

      if (!this.document || !this.document.sticker) {
        throw new Error('Documento O Path No Están Definidos');
      }
    } catch (error) {
      console.error('Error En Load Data:', error);
      throw error;
    }
  }

  // Cargar el documento PDF y generar la URL segura
  private async loadDocument(): Promise<void> {
    try {
      const data = await this.storageService
        .getFile(
          this.document.sticker,
          'FILE',
          ' ',
          'Visualización De Sticker Por Usuario Por Medio De Información',
          'Visualización De Sticker Por Usuario Por Medio De Información',
          'Visualización De Sticker Por Usuario Por Medio De Información',
          this.document.radicado != null ? this.document.id : null
        )
        .toPromise();

      if (data) {
        this.watermarkText = this.user.username;
        const objectUrl = URL.createObjectURL(data); // Genera una URL segura
        this.safeFileUrl =
          this.sanitizer.bypassSecurityTrustResourceUrl(objectUrl);
      } else {
        console.error('Cadena Base64 No Válida.');
      }
    } catch (error) {
      console.error('Error Al Obtener El Archivo:', error);
    }
  }

}
