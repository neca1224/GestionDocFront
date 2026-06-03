import { Component, OnInit, OnDestroy } from '@angular/core';
import { AuthService } from 'src/app/service/auth/auth.service';
import { DataSharedService } from 'src/app/service/dataShared/data-shared.service';
import { StorageService } from 'src/app/service/storage/storage.service';

@Component({
  selector: 'app-pdf-viewer',
  templateUrl: './pdf-viewer.component.html',
  styleUrls: ['./pdf-viewer.component.css'],
})
export class PdfViewerComponent implements OnInit, OnDestroy {

  watermarkRepeats: number[] = Array(18).fill(0);
  
  // ng2-pdf-viewer acepta string (url), Uint8Array o un objeto PDFSource
  pdfSrc: any = null; 
  watermarkText: string = '';
  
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
      console.error('Error inicializando el visor:', error);
    }
  }

  ngOnDestroy(): void {
    // Limpieza de memoria
    if (this.objectUrl) {
      URL.revokeObjectURL(this.objectUrl);
      this.objectUrl = null;
    }
    this.pdfSrc = null;
  }

  private initSessionData(): void {
    const instance = this.dataShared.getInstanceProcess();

    if (instance.id) {
      localStorage.setItem('instanceDocument', JSON.stringify(instance));
    } else if (localStorage.getItem('instanceDocument')) {
      this.dataShared.setInstanceProcess(JSON.parse(localStorage.getItem('instanceDocument')!));
    }

    const user = this.authService.getUserInfo();
    this.watermarkText = user?.username || 'Usuario';
  }

  private async loadDocument(): Promise<void> {
    const instance = this.dataShared.getInstanceProcess();
    const doc = instance.documento;
    const depElabora = doc.dependenciaElabora;

    if (!doc?.path) {
      console.error('Documento o path no definidos');
      return;
    }

    if (!depElabora?.sigla) {
      console.error('No se encontro la sigla de la dependencia que elaboro el documento');
    }

    const indicativo = instance.proceso?.indicativo;
    const isPdfConversionNeeded = ['1', '3', '5'].includes(indicativo);
    const fileType = isPdfConversionNeeded ? 'PDF' : 'FILE';

    try {
      const data = await this.storageService.getFile(
        doc.path,
        fileType,
        depElabora?.sigla,
        'Visualización De Documento Por Usuario Por Medio De Información',
        'Visualización De Documento Por Usuario Por Medio De Información',
        'Visualización De Documento Por Usuario Por Medio De Información',
        doc.radicado != null ? doc.id : null
      ).toPromise();

      if (data) {
        // Limpiamos URL previa si existe
        if (this.objectUrl) {
          URL.revokeObjectURL(this.objectUrl);
        }

        // Creamos la nueva URL. 
        // ng2-pdf-viewer maneja esto muy rápido.
        this.objectUrl = URL.createObjectURL(data);
        this.pdfSrc = this.objectUrl;
      }

    } catch (error) {
      console.error('Error al obtener el archivo:', error);
    }
  }
}