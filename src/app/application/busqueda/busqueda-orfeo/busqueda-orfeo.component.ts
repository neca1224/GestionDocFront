import { Component, OnInit } from '@angular/core';
import { BusquedaAvanzadaOrfeoResponseDTO } from '../../dto/radicadoDTO/BusquedaAvanzadaOrfeoResponseDTO';
import { RadicadoService } from 'src/app/service/radicado/radicado.service';
import { Router } from '@angular/router';
import { MessageService, ConfirmationService, Message } from 'primeng/api';
import { AuthService } from 'src/app/service/auth/auth.service';
import { AuthResponseDTO } from '../../dto/auth/auth-response-dto';
import { BusquedaAvanzadaOrfeoRequestDTO } from '../../dto/radicadoDTO/BusquedaAvanzadaOrfeoRequestDTO';
import { HistorialEventosService } from 'src/app/service/historialEventos/historialEventos.service';
import { HistorialEventosDTO } from '../../dto/historialEventosDTO/HistorialEventosDTO';
import { UserInfoResponseDTO } from '../../dto/auth/user-info-response-dto';

@Component({
  selector: 'app-busqueda-orfeo',
  templateUrl: './busqueda-orfeo.component.html',
  styleUrls: ['./busqueda-orfeo.component.css'],
  providers: [MessageService, ConfirmationService]
})
export class BusquedaOrfeoComponent implements OnInit {

  pageTitle: string = 'BÚSQUEDA DE DOCUMENTOS EN ORFEO';
  msgs: Message[] = [];
  viewModalDoc: boolean = false;

  busquedaAvanzadaRequest: BusquedaAvanzadaOrfeoRequestDTO = new BusquedaAvanzadaOrfeoRequestDTO();
  busquedaAvanzadaResponse: BusquedaAvanzadaOrfeoResponseDTO[] = [];
  radicado: BusquedaAvanzadaOrfeoResponseDTO = new BusquedaAvanzadaOrfeoResponseDTO();
  historialEventos: HistorialEventosDTO[] = [];
  showInputDialog: boolean = false;
  displayModalHistorial: boolean = false;

  spinner: boolean = false;
  // variable para obtener la informacion del usuario
  userInfo: UserInfoResponseDTO | null;
  userSessionRolId: number = 1;
  userSessionClaId: number = 1;

  clasificaciones: { [key: number]: string } = {
    0: 'PÚBLICA',
    1: 'CONFIDENCIAL',
    2: 'RESTRINGIDO',
    3: 'RESERVADO',
    4: 'SECRETO',
    5: 'ULTRASECRETO',
    6: 'EXCLUSIVO DE COMANDO',
    7: 'PÚBLICA CLASIFICADA',
    8: 'PÚBLICA RESERVADA'
  };

  constructor(
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private router: Router,
    private authService: AuthService,
    private radicadoService: RadicadoService,
    private historialService: HistorialEventosService
  ) {
    if (this.userInfo !== null) {
      this.userInfo = authService.getUserInfo();
      this.userSessionRolId = this.userInfo ? this.userInfo.rol.id : 1; // Por defecto se coloca que el rol es Funcionario
      this.userSessionClaId = this.userInfo ? this.userInfo.clasificacion.id : 1; // Por defecto se coloca que la clasificacion es Publica
    }
  }

  ngOnInit(): void {
  }

  /**
   * Metodo para realizar la busqueda segun los campos llenados del formulario
   */
  search() {
    this.busquedaAvanzadaResponse = [];

    if (this.busquedaAvanzadaRequest.asunto != null ||
      (this.busquedaAvanzadaRequest.fechaInicio != null && this.busquedaAvanzadaRequest.fechaFinal) ||
      this.busquedaAvanzadaRequest.radicado != null
    ) {

      this.spinner = true;
      this.radicadoService
        .busquedaAvanzada(this.busquedaAvanzadaRequest)
        .subscribe((data) => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Busqueda Realizada Con Éxito',
          });
          this.busquedaAvanzadaResponse = data;
          this.spinner = false
        });
    }
  }

  /**
   * Metodo par limpiar un campo del formulario
   * @param field Campo a limpiar
   */
  clearField(field: string) {
    if (this.busquedaAvanzadaRequest[field]) {
      this.busquedaAvanzadaRequest[field] = null;
    }
  }

  historial(radicado: number) {
    this.spinner = true;
    this.historialService.getByRadicado(radicado).subscribe(data => {
      this.historialEventos = data;
      this.spinner = false;
      this.displayModalHistorial = true;
    });
  }

  view(radicado: BusquedaAvanzadaOrfeoResponseDTO) {
    this.radicado = radicado;
    if(this.userSessionRolId == 2){
      // el administrador puede visualizar todo
      this.viewModalDoc = true;
    }else{
      switch (this.userSessionClaId) {
      case 7:
        // Puede ver todo - publica reservada
        this.viewModalDoc = true;
        break;
      case 3:
        // puede ver todo exepto publica reservada - publica clasificada
        if (this.radicado.clasificacion != 8) {
          this.viewModalDoc = true;
        } else {
          this.messageService.add({
            severity: 'warn',
            summary: 'Advertencia',
            detail: 'No Puedes Visualizar Este Documento, No Tienes Permisos Suficientes',
          });
        }
        break;
      case 6:
        // puede ver todo excepto publica reservada y publica clasificada y exclusivo de comando - ultrasecreto
        if (this.radicado.clasificacion != 8 && this.radicado.clasificacion != 7 && this.radicado.clasificacion != 6) {
          this.viewModalDoc = true;
        } else {
          this.messageService.add({
            severity: 'warn',
            summary: 'Advertencia',
            detail: 'No Puedes Visualizar Este Documento, No Tienes Permisos Suficientes',
          });
        }
        break;
      case 5:
        // puede ver todo excepto publica reservada y publica clasificada y ultrasecreto y exclusivo de comando - secreto
        if (this.radicado.clasificacion != 8 && this.radicado.clasificacion != 7 && this.radicado.clasificacion != 6 && this.radicado.clasificacion != 5) {
          this.viewModalDoc = true;
        } else {
          this.messageService.add({
            severity: 'warn',
            summary: 'Advertencia',
            detail: 'No Puedes Visualizar Este Documento, No Tienes Permisos Suficientes',
          });
        }
        break;
      case 4:
        // puede ver todo excepto publica reservada y publica clasificada y ultrasecreto y exclusivo de comando y secreto - confidencial
        if (this.radicado.clasificacion != 8 && this.radicado.clasificacion != 7 && this.radicado.clasificacion != 6 && this.radicado.clasificacion != 5 && this.radicado.clasificacion != 4 && this.radicado.clasificacion != 3) {
          this.viewModalDoc = true;
        } else {
          this.messageService.add({
            severity: 'warn',
            summary: 'Advertencia',
            detail: 'No Puedes Visualizar Este Documento, No Tienes Permisos Suficientes',
          });
        }
        break;
      case 2:
        // puede ver todo excepto publica reservada y publica clasificada y ultrasecreto y exclusivo de comando y secreto y confidencial - restringido
        if (this.radicado.clasificacion != 8 && this.radicado.clasificacion != 7 && this.radicado.clasificacion != 6 && this.radicado.clasificacion != 5 && this.radicado.clasificacion != 4 && this.radicado.clasificacion != 3 && this.radicado.clasificacion != 1) {
          this.viewModalDoc = true;
        } else {
          this.messageService.add({
            severity: 'warn',
            summary: 'Advertencia',
            detail: 'No Puedes Visualizar Este Documento, No Tienes Permisos Suficientes',
          });
        }
        break;
      case 1:
        if (this.radicado.clasificacion == 0) {
          this.viewModalDoc = true;
        } else {
          this.messageService.add({
            severity: 'warn',
            summary: 'Advertencia',
            detail: 'No Puedes Visualizar Este Documento, No Tienes Permisos Suficientes',
          });
        }
        // solo puede ver documentos publicos
        break;
      default:
        // no puede ver nada
        break;
    }
    }
    
  }

}
