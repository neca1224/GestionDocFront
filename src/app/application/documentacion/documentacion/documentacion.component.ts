import { Component, OnInit } from '@angular/core';
import { MessageService, ConfirmationService, Message } from 'primeng/api';
import { MultimediaResource } from 'src/app/models/multimediaResource/multimediaResource';
import { RecursoDownloadResponse } from '../../dto/multimediaResourceDTO/RecursoDownloadResponse';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { MultimediaResourceService } from 'src/app/service/multimediaResource/multimedia-resource.service';
import { StorageService } from 'src/app/service/storage/storage.service';
import { UtilService } from 'src/app/service/util/util.service';

@Component({
  selector: 'app-documentacion',
  templateUrl: './documentacion.component.html',
  styleUrls: ['./documentacion.component.css'],
  providers: [MessageService, ConfirmationService],
})
export class DocumentacionComponent implements OnInit {
  recursosMultimedia: MultimediaResource[] = [];
  recursoDownloadResponse: RecursoDownloadResponse = new RecursoDownloadResponse();
  spinner: boolean = false;
  fileBase64: string | null = null;
  safeFileUrl: SafeResourceUrl | null = null;

  // variable para los mensajes de alerta
  msgs: Message[] = [];

  pageTitle = 'DOCUMENTACIÓN';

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

  async open(recursoMultimedia: MultimediaResource): Promise<void> {
    this.spinner = true;
    let data = await this.storageService
      .getFile(
        recursoMultimedia.path,
        'FILE',
        ' ',
        'Visualizacion De Archivo Multimedia',
        'Visualizacion De Archivo Multimedia',
        'Visualizacion De Archivo Multimedia'
      )
      .toPromise();

    const objectUrl = URL.createObjectURL(data);
    // Guardamos en el recurso mismo
    recursoMultimedia.safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(objectUrl);

    this.spinner = false;
  }



}
