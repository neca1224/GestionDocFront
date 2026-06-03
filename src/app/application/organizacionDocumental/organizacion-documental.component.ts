import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { DocumentOrganization } from 'src/app/models/documentOrganization/document-organization.model';
import { DocumentOrganizationClassification } from 'src/app/models/documentOrganizationClassification/document-organization-classification.model';
import { DocumentOrganizationType } from 'src/app/models/documentaryOrganizationType/documentary-organization-type.model';
import { DocumentOrganizationClassificationService } from 'src/app/service/documentOrganizationClassification/document-organization-classification.service';
import { DocumentOrganizationTypeService } from 'src/app/service/documentOrganizationType/document-organization-type.service';
import { DocumentOrganizationService } from 'src/app/service/documentOrganization/document-organization.service';
import { Trd } from 'src/app/models/trd/trd.model';
import { TrdService } from 'src/app/service/trd/trd.service';
import { DocumentOrganizationList } from 'src/app/models/documentOrganization/document-organization-list.model';
import { DocumentOrganizationCreate } from 'src/app/models/documentOrganization/document-organization-create.model';
import { DocsOrgDocService } from 'src/app/service/docsOrgDoc/docs-org-doc.service';
import { DocOrgDocListData } from '../dto/docsOrgDoc/docs-org-doc-list-data';
import { InstanceProcessService } from 'src/app/service/instanceProcess/instance-process.service';
import { InstanceProcess } from 'src/app/models/instanceProcess/instance-process.model';
import { DataSharedService } from 'src/app/service/dataShared/data-shared.service';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';
import { AuthService } from 'src/app/service/auth/auth.service';
import { AuthResponseDTO } from '../dto/auth/auth-response-dto';
import { UserInfoResponseDTO } from '../dto/auth/user-info-response-dto';
import { TrdTipoSerieList } from '../dto/organizacionDocDTO/TrdTipoSerieList';

@Component({
  selector: 'app-organizacion-documental',
  templateUrl: './organizacion-documental.component.html',
  styleUrls: ['./organizacion-documental.component.css'],
  providers: [MessageService],
})
export class OrganizacionDocumentalComponent implements OnInit {

  // titulos para pagina
  pageTitle = 'ORGANIZACIÓN DOCUMENTAL';
  modalTittle = '';

  // Objetos inicializados
  docOrgType: DocumentOrganizationType = new DocumentOrganizationType();
  documentOrganization: DocumentOrganization = new DocumentOrganization();
  classificationSelected: DocumentOrganizationClassification = new DocumentOrganizationClassification();
  trdSerieSelected: Trd = new Trd();
  trdSubSerieSelected: Trd = new Trd();
  docOrgCreate: DocumentOrganizationCreate = new DocumentOrganizationCreate();
  instanceProcess: InstanceProcess = new InstanceProcess();

  // Arreglos vacios
  docOrgClassificationModel: DocumentOrganizationClassification[] = [];
  docOrgTypeModel: DocumentOrganizationType[] = [];
  documentOrganizationModel: DocumentOrganizationList[] = [];
  docsExpedienteModel: DocOrgDocListData[] = [];
  trdClaModel: TrdTipoSerieList[] = [];
  trdSubSerieModel: Trd[] = [];

  // Variable para el modal de nueva organizacion documental
  displayModalOrgDoc: boolean = false;
  displayModalDocsExp: boolean = false;
  treeTrd: boolean = false;
  spinner: boolean = false;
  isLoading: boolean = false;

  // variable para obtener la informacion del usuario
  userInfo: UserInfoResponseDTO | null;
  userSessionRole: string;

  constructor(
    public router: Router,
    private messageService: MessageService,
    private docOrgClassificationService: DocumentOrganizationClassificationService,
    private docOrgTypeService: DocumentOrganizationTypeService,
    private documentOrganizationService: DocumentOrganizationService,
    private trdService: TrdService,
    private docsOrgDocService: DocsOrgDocService,
    private instanceProcessService: InstanceProcessService,
    private dataShared: DataSharedService,
    private authService: AuthService
  ) {
    if (this.userInfo !== null) {
      this.userInfo = authService.getUserInfo();
      this.userSessionRole = this.userInfo.rol ? this.userInfo.rol.nombre : '';
    }
  }

  ngOnInit(): void {
    this.loadData();
  }

  /**
   * Metodo para cargar la informacion inicial para la organizacion documental
   */
  loadData() {
    this.spinner = true;
    this.documentOrganizationService.getByDepId().subscribe((response) => {
      this.documentOrganizationModel = response;
      this.spinner = false;
    });
  }

  /**
   * Metodo para crear una nueva organizacion documental
   */
  newDocumentaryOrganization() {
    this.modalTittle = "Crear Organización Documental";
    this.displayModalOrgDoc = true;
    this.spinner = true;

    this.docOrgClassificationService.getAll().subscribe((response) => {
      this.docOrgClassificationModel = response;
      this.spinner = false;
    });
    this.spinner = true;
    this.docOrgTypeService.getAll().subscribe((response) => {
      this.docOrgTypeModel = response;
      this.spinner = false;
    });

    this.documentOrganization = new DocumentOrganization();
    this.classificationSelected = null;
    this.trdSerieSelected = null;
    this.trdSubSerieSelected = null;
  }

  /**
   * Metodo para tomar los cambios que se realicen en el dropdown de la clasificacion
   * @param $event 
   */
  onCLassificationChange($event) {
    this.documentOrganization.clasificacionOrganizacionDoc = this.classificationSelected;

    this.spinner = true;
    if (this.classificationSelected != null || this.classificationSelected != undefined) {
      this.trdService.getByClaId(this.classificationSelected.id, this.userInfo.dependencia.id).subscribe((response) => {
        this.trdClaModel = response;
        this.spinner = false;
      });
    }
  }

  /**
   * Metodo para tomar los cambios que se hagan en el dropdown de serie
   * @param $event 
   */
  onSerieChange($event) {
    this.documentOrganization.serie = this.trdSerieSelected;
    this.docOrgCreate.serieId = this.trdSerieSelected.id;
    this.docOrgCreate.nombre = this.trdSerieSelected.nombre;
  }

  /**
   * Metodo para tomar los cambios que se hagan en el dropdown de la subserie
   * @param $event 
   */
  onSubSerieChange($event) {
    this.documentOrganization.subSerie = this.trdSubSerieSelected;
    this.docOrgCreate.subSerieId = this.trdSubSerieSelected.id;
  }


  // metodo para redirigir o cargar tabla con informacion del expediente (documentos)
  viewDocOrg(idExp: number) {
    this.modalTittle = "Documentos De Organización Documental";
    this.displayModalDocsExp = true;
    this.spinner = true;
    this.docsOrgDocService.getDocsByExp(idExp).subscribe(data => {
      this.docsExpedienteModel = data;
      this.spinner = false;
    });
  }

  onSubmit() {
    this.isLoading = true;
    this.docOrgCreate.claExpId = this.documentOrganization.clasificacionOrganizacionDoc.id;
    this.docOrgCreate.tipoExpId = this.documentOrganization.tipoOrganizacionDocumental.id
    this.docOrgCreate.descripcion = this.documentOrganization.descripcion.toUpperCase();

    this.spinner = true;
    if (this.validateForm(this.docOrgCreate)) {
        this.documentOrganizationService
          .save(this.docOrgCreate)
          .subscribe({
            next: (response) => {
              this.spinner = false;
              this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Organizacion Documental Creada Con Éxito' });
              this.displayModalOrgDoc = false;
              this.isLoading = false;              
              this.loadData();
              this.loadData();
            },
            error: (err) => {
              this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No Se Logro Crear La Organizacion Documental' });
              this.displayModalOrgDoc = false;
              this.isLoading = false;
              this.spinner = false;
            },
          });
    } else {
        this.isLoading = false;
        this.spinner = false;
        this.messageService.add({
          severity: 'Error',
          summary: 'Valide Todos Los Campos Del Formulario',
          detail: 'Llene La Informacion Completa De La Organizacion Documental',
        });
      }
  }

  searchInstanceProcess(idInstanceProcess: number) {
    this.spinner = true;
    this.instanceProcessService.getById(idInstanceProcess)
      .subscribe(data =>{
        this.instanceProcess = data;
        this.view();
        this.spinner = false;
      });
  }

  view() {
    switch (this.instanceProcess.proceso.indicativo) {
      case "1":
        // RADICACION DE SALIDA
        this.dataShared.setInstanceProcess(this.instanceProcess);
        this.dataShared.setDocument(this.instanceProcess.documento);
        this.router.navigate([UrlPaths.PRIVATE_REGISTRO_DOCUMENTO_EXTERNO]);
        break;
      case "2":
        // RADICACION DE ENTRADA
        this.dataShared.setInstanceProcess(this.instanceProcess);
        this.dataShared.setDocument(this.instanceProcess.documento);
        this.router.navigate([UrlPaths.PRIVATE_REGISTRO_DOCUMENTO_ENTRANTE]);
        break;
      case "3":
        // RADICACION INTERNA
        this.dataShared.setInstanceProcess(this.instanceProcess);
        this.dataShared.setDocument(this.instanceProcess.documento);
        this.router.navigate([UrlPaths.PRIVATE_REGISTRO_DOCUMENTO]);
        break;
      case "4":
        // RADICACION DE ACTOS ADMINISTRATIVOS
        this.dataShared.setInstanceProcess(this.instanceProcess);
        this.dataShared.setDocument(this.instanceProcess.documento);
        this.router.navigate([UrlPaths.PRIVATE_REGISTRO_DOCUMENTO_ACTA]);
        break;
      case "5":
          // RADICACION INTERNA MANUSCRITA
          this.dataShared.setInstanceProcess(this.instanceProcess);
          this.dataShared.setDocument(this.instanceProcess.documento);
          this.router.navigate([UrlPaths.PRIVATE_REGISTRO_DOCUMENTO_INTERNO_MAN]);
          break;
    }
  }

  validateForm(docOrg: DocumentOrganizationCreate): boolean {
    if (docOrg.tipoExpId == null || docOrg.tipoExpId == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Seleccione El Tipo De Expediente',
      });
      return false;
    }

    if (docOrg.claExpId == null || docOrg.claExpId == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Seleccione El Tipo De Serie De La Organizacion Documental',
      });
      return false;
    }

    if (this.trdSerieSelected == null || this.trdSerieSelected == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Seleccione La Serie De La Organizacion Documental',
      });
      return false;
    }

    if (docOrg.descripcion == null || docOrg.descripcion == undefined) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Dijite La Descripcion De La Organizacion Documental',
      });
      return false;
    }

    return true;
  }

}
