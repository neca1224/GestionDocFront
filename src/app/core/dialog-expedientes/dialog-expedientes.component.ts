import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { event } from 'jquery';
import { finalize } from 'rxjs';
import { Document } from 'src/app/models/document/document.model';
import { DocumentOrganization } from 'src/app/models/documentOrganization/document-organization.model';
import { DocumentOrganizationService } from 'src/app/service/documentOrganization/document-organization.service';

@Component({
  selector: 'app-dialog-expedientes',
  templateUrl: './dialog-expedientes.component.html',
  styleUrls: ['./dialog-expedientes.component.css']
})
export class DialogExpedientesComponent implements OnInit {

  @Output() expedienteAsigned = new EventEmitter<DocumentOrganization>(); // Emite el expediente seleccionado al componente que lo implemente
  document: Document = new Document();

  documentOrganizationModel: DocumentOrganization[] = [];

  docOrgSelected: DocumentOrganization | null = null;

  spinner: boolean = false;

  constructor(
    private documentOrganizationService: DocumentOrganizationService,
  ) { }

  ngOnInit(): void {
    if (localStorage.getItem('document')) {
      this.document = JSON.parse(localStorage.getItem('document'));
    }

    this.loadData();
  }

  /**
   * Metodo para cargar la informacion de los expedientes 
   */
  loadData() {

    if (this.document.fechaRadicado != null) {
      if (this.document.trd) {
        this.documentOrganizationService.getByDocumentSubSerie(this.document.trd.id).pipe(
          finalize(() => (this.spinner = false)))
          .subscribe((data) => {
            // console.log("Expendientes: ", data);
            this.documentOrganizationModel = data;
            this.spinner = false;
          })
      }
    }
  }

  /**
   * Metodo para tomar la seleccion del usuario
   * @param $event 
   */
  onChange($event) {
    this.expedienteAsigned.emit(this.docOrgSelected);
  }

}
