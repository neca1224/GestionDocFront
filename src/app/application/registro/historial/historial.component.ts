import { Component, Input, OnInit } from '@angular/core';
import { MessageService, ConfirmationService, Message } from 'primeng/api';
import { ApiFileRequest } from 'src/app/models/apiFileRequest/apiFileRequest';
import { Dependence } from 'src/app/models/dependence/dependence.model';
import { DocumentUserAproval } from 'src/app/models/documentUserApproval/documentUserAproval.model';
import { DocumentUserReview } from 'src/app/models/documentUserReview/documentUserReview.model';
import { DocumentUserSignature } from 'src/app/models/documentUserSignature/documentUserSignature.model';
import { InstanceProcess } from 'src/app/models/instanceProcess/instance-process.model';
import { InstanceProcessHistory } from 'src/app/models/instanceProcessHistory/instance-process-history.model';
import { ApiFileRequestService } from 'src/app/service/apiFileRequest/api-file-request.service';
import { DocumentUserAprovalService } from 'src/app/service/documentUserAproval/document-user-aproval.service';
import { DocumentUserReviewService } from 'src/app/service/documentUserReview/document-user-review.service';
import { DocumentUserSignatureService } from 'src/app/service/documentUserSignature/document-user-signature.service';
import { InstanceProcessHistoryService } from 'src/app/service/instanceProcessHistory/instance-process-history.service';

@Component({
  selector: 'app-historial',
  templateUrl: './historial.component.html',
  styleUrls: ['./historial.component.css'],
  providers: [MessageService, ConfirmationService],
})
export class HistorialComponent implements OnInit {
  @Input('instanceProcess') instanceProcess: InstanceProcess = new InstanceProcess();
  @Input('buttonOnly') buttonOnly: boolean = false; // Nuevo input para mostrar solo el botón

  headerText: string = "Historial";
  vistoBuenos: DocumentUserAproval[] = [];
  revisos: DocumentUserReview[] = [];
  firmas: DocumentUserSignature[] = [];
  // variable para los mensajes de alerta
  msgs: Message[] = [];

  history: InstanceProcessHistory[] = [];
  historyVisualizacion: ApiFileRequest[] = [];
  multiDep?: Dependence[];
  visible: boolean = false;
  spinnerVisualizacion: boolean = false;
  
  // Opciones para el p-selectButton
  viewOptions: any[] = [
    { label: 'Historial', value: 'historial' },
    { label: 'Historial de Visualización y Descarga', value: 'visualizacion' }
  ];
  selectedView: string = 'historial';

  constructor(
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private userAprovalService: DocumentUserAprovalService,
    private userReviewService: DocumentUserReviewService,
    private userSignatureService: DocumentUserSignatureService,
    private instanceProcessHistoryService: InstanceProcessHistoryService,
    private apiFileRequestService: ApiFileRequestService
  ) { }

  ngOnInit(): void {
    if (!this.buttonOnly) {
      this.loadData();
    }
  }

  loadData(){
    // Solo cargar si hay un documento válido
    if (!this.instanceProcess?.documento?.id) {
      return;
    }

    this.userAprovalService.getByDocument(this.instanceProcess.documento.id).subscribe(data=>{
      this.vistoBuenos = data;
    });

    this.userReviewService.getByDocument(this.instanceProcess.documento.id).subscribe(data=>{
      this.revisos = data;
    });

    this.userSignatureService.getByDocument(this.instanceProcess.documento.id).subscribe(data=>{
      this.firmas = data;
    });

    this.instanceProcessHistoryService.getAllByDocument(this.instanceProcess.documento.id).subscribe(data=>{
      this.history = data;
    });

    this.multiDep = this.instanceProcess.documento.dependenciasDestino;
  }

  loadVisualizacionData(){
    this.spinnerVisualizacion = true;
    this.apiFileRequestService.getAllByDocument(this.instanceProcess.documento.id).subscribe(data=>{
      this.historyVisualizacion = data;
      this.spinnerVisualizacion = false;
    }, error => {
      this.spinnerVisualizacion = false;
    });
  }

  showDialog(){
    this.visible = true;
    this.selectedView = 'historial';
    
    // Cargar datos del historial cuando se abre el diálogo (solo si no se han cargado antes)
    if (this.history.length === 0) {
      this.loadData();
    }
  }

  onViewChange(event: any){
    // Cargar datos de visualización solo cuando se cambia a esa vista y aún no se han cargado
    if (this.selectedView === 'visualizacion' && this.historyVisualizacion.length === 0) {
      this.loadVisualizacionData();
    }
  }

}
