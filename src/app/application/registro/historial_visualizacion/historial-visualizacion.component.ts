import { Component, Input, OnInit } from '@angular/core';
import { MessageService, ConfirmationService, Message } from 'primeng/api';
import { ApiFileRequest } from 'src/app/models/apiFileRequest/apiFileRequest';
import { InstanceProcess } from 'src/app/models/instanceProcess/instance-process.model';
import { ApiFileRequestService } from 'src/app/service/apiFileRequest/api-file-request.service';

@Component({
  selector: 'app-historial-visualizacion',
  templateUrl: './historial-visualizacion.component.html',
  styleUrls: ['./historial-visualizacion.component.css'],
  providers: [MessageService, ConfirmationService],
})
export class HistorialVisualizacionComponent implements OnInit {
  @Input('instanceProcess') instanceProcess: InstanceProcess = new InstanceProcess();

  headerText: string = "Historial de Visualización y Descarga";
  history: ApiFileRequest[] = [];
  // variable para los mensajes de alerta
  msgs: Message[] = [];
  visible: boolean = false;
  spinner: boolean = false;

  constructor(
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private apiFileRequestService: ApiFileRequestService
  ) { }

  ngOnInit(): void {
   
  }

  loadData(){
    this.spinner = true;
    this.apiFileRequestService.getAllByDocument(this.instanceProcess.documento.id).subscribe(data=>{
      this.history = data;
      this.spinner = false;
    }, error => {
      this.spinner = false;
    });
  }

  showDialog(){
    this.visible = true;
     this.loadData();
  }

}
