import { Component, OnInit, OnDestroy } from '@angular/core';
import { AuthService } from 'src/app/service/auth/auth.service';
import { DataSharedService } from 'src/app/service/dataShared/data-shared.service';
import { StorageService } from 'src/app/service/storage/storage.service';

@Component({
  selector: 'app-pdf-viewer-man',
  templateUrl: './pdf-viewer-man.component.html',
  styleUrls: ['./pdf-viewer-man.component.css']
})
export class PdfViewerManComponent implements OnInit, OnDestroy {

  pdfSrc: any = null; 
  watermarkText: string = '';
  watermarkRepeats: number[] = Array(20).fill(0);
  
  // Variable para control de memoria
  private objectUrl: string | null = null;

  constructor(
    private storageService: StorageService,
    private dataShared: DataSharedService,
    private authService: AuthService
  ) { }

  async ngOnInit(): Promise<void> {
    try {
      this.initSessionData();
      await this.loadDocument();
    } catch (error) {
      console.error('Error al cargar los datos o inicializar el visor:', error);
    }
  }

  ngOnDestroy(): void {
    // Liberar memoria del navegador
    if (this.objectUrl) {
      URL.revokeObjectURL(this.objectUrl);
      this.objectUrl = null;
    }
    this.pdfSrc = null;
  }

  private initSessionData(): void {
    if (this.dataShared.getInstanceProcess().id) {
      localStorage.setItem('instanceDocument', JSON.stringify(this.dataShared.getInstanceProcess()));
    } else if (localStorage.getItem('instanceDocument')) {
      this.dataShared.setInstanceProcess(JSON.parse(localStorage.getItem('instanceDocument')!));
    }

    const user = this.authService.getUserInfo();
    this.watermarkText = user?.username || 'Usuario';
  }

  private async loadDocument(): Promise<void> {
    try {
      const instance = this.dataShared.getInstanceProcess();
      const doc = instance.documento;

      // Validación específica para pathManuscrito
      if (!doc || !doc.pathManuscrito) {
        throw new Error('Documento o Path Manuscrito no están definidos');
      }

      let data;

      // Lógica original del switch
      if (instance.proceso.indicativo === '5') {
        // RADICACION INTERNA MANUSCRITA
        data = await this.storageService.getFile(
          doc.pathManuscrito,
          'FILE',
          ' ',
          'Visualización De Documento Manuscrito Por Usuario Por Medio De Información',
          'Visualización De Documento Manuscrito Por Usuario Por Medio De Información',
          'Visualización De Documento Manuscrito Por Usuario Por Medio De Información',
          doc.radicado != null ? doc.id : null
        ).toPromise();
      }

      if (data) {
        // Limpiamos URL previa si existiera
        if (this.objectUrl) {
          URL.revokeObjectURL(this.objectUrl);
        }
        
        // Creamos una URL segura para el Blob (Mejor rendimiento que pasar el blob directo)
        this.objectUrl = URL.createObjectURL(data);
        this.pdfSrc = this.objectUrl;
      }

    } catch (error) {
      console.error('Error al obtener el archivo:', error);
    }
  }
}