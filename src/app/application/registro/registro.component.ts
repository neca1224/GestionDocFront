import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProcessService } from 'src/app/service/process/process.service';
import { Process } from 'src/app/models/process/process.model';
import { InstanceProcess } from 'src/app/models/instanceProcess/instance-process.model';
import { DataSharedService } from 'src/app/service/dataShared/data-shared.service';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';
import { AuthService } from 'src/app/service/auth/auth.service';
import { UserInfoResponseDTO } from '../dto/auth/user-info-response-dto';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css']
})
export class RegistroComponent implements OnInit {

  pageTitle = 'PROCESO DE GESTIÓN Y TRÁMITE DE LOS DOCUMENTOS.';

  processList: Process[] = [];
  filteredProcesses: Process[] = [];
  instanceProcess: InstanceProcess = new InstanceProcess();

  // Variables de informacion del usuario
  userSessionName: string;
  userSessionRole: string;

  // variable para obtener la informacion del usuario
  userInfo: UserInfoResponseDTO | null;

  isRotated: boolean = false;
  menuIcon: string = '/assets/img/menuDesplegable.svg';

  constructor(
    private router: Router,
    private processService: ProcessService,
    private dataShared: DataSharedService,
    private authService: AuthService,
  ) {
    if (this.userInfo !== null) {
      this.userInfo = authService.getUserInfo();
      this.userSessionName = this.userInfo ? this.userInfo.username : '';
      this.userSessionRole = this.userInfo.rol ? this.userInfo.rol.nombre : '';
    }
  }

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.processService.getAll().subscribe(data => {
      this.processList = data;

      // Filtro para mostrar RADICACION DE ENTRADA A ROL REGISTRO
      if (this.userSessionRole === 'Funcionario' || this.userSessionRole === 'Administrador Archivo') {
        // Si el rol es "Registro", mostramos solo los procesos '5'
        this.filteredProcesses = this.processList.filter(process => process.indicativo !== '4' && process.indicativo !== '2');
      } else if(this.userSessionRole === 'Ventanilla'){
         // Si el rol es "Registro", mostramos solo los procesos '5'
        this.filteredProcesses = this.processList.filter(process => process.indicativo !== '1' && process.indicativo !== '3' && process.indicativo !== '5');        
      }else{
        // Si el rol no es "Registro", mostramos todos los procesos excepto el de indicativo '2'
        this.filteredProcesses = this.processList;
      }
    });
  }

  documento(process: Process) {
    switch (process.indicativo) {
      case '1':
        // RADICACION DE SALIDA
        this.dataShared.setProcess(process);
        this.router.navigate([UrlPaths.PRIVATE_REGISTRO_DOCUMENTO_EXTERNO]);
        break;
      case '2':
        // RADICACION DE ENTRADA
        this.dataShared.setProcess(process);
        this.router.navigate([UrlPaths.PRIVATE_REGISTRO_DOCUMENTO_ENTRANTE]);
        break;
      case '3':
        // RADICACION INTERNA
        this.dataShared.setProcess(process);
        this.router.navigate([UrlPaths.PRIVATE_REGISTRO_DOCUMENTO]);
        break;
      case '4':
        // RADICACION DE ACTOS
        this.dataShared.setProcess(process);
        this.router.navigate([UrlPaths.PRIVATE_REGISTRO_DOCUMENTO_ACTA]);
        break;
      case '5':
        // RADICACION INTERNA MANUSCRITA
        this.dataShared.setProcess(process);
        this.router.navigate([UrlPaths.PRIVATE_REGISTRO_DOCUMENTO_INTERNO_MAN]);
        break;
    }
  }
}
