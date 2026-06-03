import { Component, OnInit, ViewChild } from '@angular/core';
import { MessageService } from 'primeng/api';
import { Dependence } from 'src/app/models/dependence/dependence.model';
import { OfficialCommunications } from 'src/app/models/officialCommunications/official-communications';
import { OfficialCommunicationsService } from 'src/app/service/officialCommunications/official-communications.service';
// import { OfficialCommunicationsDTO } from '../dto/communicationsOfcDTO/official-communications-DTO';
import { AuthService } from 'src/app/service/auth/auth.service';
import { AuthResponseDTO } from '../dto/auth/auth-response-dto';
import { UserPositionService } from 'src/app/service/userPosition/user-position.service';
import { Position } from 'src/app/models/position/position.model';
import { OfficialCommunicationsDTO } from '../dto/communicationsOfcDTO/official-communications-dto';
import { UserInfoResponseDTO } from '../dto/auth/user-info-response-dto';

@Component({
  selector: 'app-comunicaciones-oficiales',
  templateUrl: './comunicaciones-oficiales.component.html',
  styleUrls: ['./comunicaciones-oficiales.component.css'],
  providers: [MessageService]
})
export class ComunicacionesOficialesComponent implements OnInit {
  pageTitle: string = 'PLANILLA ENTREGA COMUNICACIONES OFICIALES';

  dependencia: Dependence = new Dependence();
  dtoCommunications: OfficialCommunicationsDTO = new OfficialCommunicationsDTO();
  positionCurrentUser: Position = new Position();

  listCommunications: string[] = [];
  listCommunicationsSearch: OfficialCommunications[] = [];
  listPositions: Position[] = [];
  acumulatedSiglas: string[] = [];

  spinner: boolean = false;
  treeDependence: boolean = false;
  userInfo: UserInfoResponseDTO | null;
  userSessionRole: string;

  constructor(
    private officialCommunicationsService: OfficialCommunicationsService,
    private authService: AuthService,
    private userPositionService: UserPositionService,
    private messageService: MessageService,
  ) {
    if (this.userInfo !== null) {
      this.userInfo = authService.getUserInfo();
      this.userSessionRole = this.userInfo.rol ? this.userInfo.rol.nombre : '';
    }
  }

  ngOnInit(): void {
    this.spinner= true;
    this.userPositionService
      .getAllByUsuario(this.userInfo.id)
      .subscribe((data) => {
        this.listPositions = data;
        this.spinner = false;
      });
  }

  searchCommunications() {
    this.spinner = true;

    const radArray = this.listCommunications.join(',');
    this.officialCommunicationsService.getCommunications(radArray).subscribe(data => {
      const newData = data.map(item => ({
        ...item, desSig: this.dependencia.sigla
      }));
      this.listCommunicationsSearch = [...this.listCommunicationsSearch, ...newData];

      if (this.dependencia?.sigla && !this.acumulatedSiglas.includes(this.dependencia?.sigla)) {
        this.acumulatedSiglas.push(this.dependencia?.sigla);
      }

      this.listCommunications = [];
      this.dependencia = new Dependence();
      this.spinner = false;
    });
  }

  showTreeDependence() {
    this.treeDependence = true;
  }

  hiddenTreeDependence() {
    this.treeDependence = false;
  }

  dependenceSelected(dependence: Dependence) {
    this.dependencia = dependence;
  }

  removeCommunication(communication: OfficialCommunications) {
    this.listCommunicationsSearch = this.listCommunicationsSearch.filter(item => item !== communication);
  }

  onInputChange(event: any): void {
    if(this.positionCurrentUser !== null) {
      this.dtoCommunications.nomCarg = this.positionCurrentUser?.nombre || '';
    }
  }

  validateChip(event: any) {
    const rawValue: string = event.value.replace(/-/g, '');
  
    // Verifica que solo sean números
    if (!/^\d+$/.test(rawValue)) {
      this.listCommunications.pop();
      this.messageService.add({
        severity: 'warn',
        summary: 'Valide Los Campos Del Formulario',
        detail: 'Digite Solo Numeros En El Campo',
      });
      return;
    }
  
    // Verifica que tenga exactamente 17 dígitos
    if (rawValue.length !== 17) {
      this.listCommunications.pop();
      this.messageService.add({
        severity: 'warn',
        summary: 'Valide Los Campos Del Formulario',
        detail: 'El Radicado Debe Tener 17 Dígitos',
      });
      return;
    }
  
    // Formatea automáticamente: YYYY-XXXX-NNNNNNNN-C
    const formatted =
      rawValue.slice(0, 4) + '-' +
      rawValue.slice(4, 8) + '-' +
      rawValue.slice(8, 16) + '-' +
      rawValue.slice(16);
  
    // Reemplaza el valor sin formato por el formateado
    this.listCommunications.pop();
    this.listCommunications.push(formatted); 
  }

  downloadCommunications(listCommunications: OfficialCommunications[]) {
    if (listCommunications.length > 0) {
      this.spinner = true;
      const safeCurrentName = this.userInfo.name;
      const safeCurrentUserDep = this.userInfo.dependencia.sigla;
      const safeCurrentUserCar = this.dtoCommunications.nomCarg;

      this.dtoCommunications.depDestino = this.acumulatedSiglas.join(', ');
      this.dtoCommunications.cuando = new Date();
      this.dtoCommunications.listCommunications = listCommunications;
      this.dtoCommunications.nomCarg = safeCurrentName+ " - " + safeCurrentUserCar + " - " + safeCurrentUserDep;

      this.officialCommunicationsService.exportCommunications(this.dtoCommunications).subscribe(data => {
        const url = window.URL.createObjectURL(data);
        const pdfObject = document.createElement('a');

        pdfObject.href = url;
        pdfObject.download = 'reporte_comunicaciones.pdf';
        pdfObject.click();
        window.URL.revokeObjectURL(url);

        this.clearForm();
        this.spinner = false;
      });
    }
  }

  clearForm() {
    this.listCommunications = [];
    this.dependencia = new Dependence();
    this.dtoCommunications = new OfficialCommunicationsDTO();
    this.positionCurrentUser = new Position();
    this.listCommunicationsSearch = [];
  }
}
