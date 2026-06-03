import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { InboxService } from 'src/app/service/inbox/inbox.service';
import { AuthService } from 'src/app/service/auth/auth.service';
import { AuthResponseDTO } from '../dto/auth/auth-response-dto';
import { InstanceProcess } from 'src/app/models/instanceProcess/instance-process.model';

import Swal from 'sweetalert2';
import { DataSharedService } from 'src/app/service/dataShared/data-shared.service';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';
import { DocumentoService } from 'src/app/service/documento/documento.service';
import { finalize, forkJoin } from 'rxjs';
import { InstanceProcessService } from 'src/app/service/instanceProcess/instance-process.service';
import { BandejasListData } from '../dto/bandejasDTO/bandejas-list-data';
import { User } from 'src/app/models/user/user.model';
import { UserUpdatePasswordDTO } from '../dto/user/user-update-password-request-dto';
import { MessageService } from 'primeng/api';
import { UserService } from 'src/app/service/user/user.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { UserInfoResponseDTO } from '../dto/auth/user-info-response-dto';
import { MegamenuActionsService } from 'src/app/service/megaMenuActions/megamenu-actions.service';

@Component({
  selector: 'app-bandejas',
  templateUrl: './bandejas.component.html',
  styleUrls: ['./bandejas.component.css'],
  providers: [MessageService]
})
export class BandejasComponent implements OnInit {

  pageTitle: string = '';

  // variable para el id del usuario en sesion
  userSessionId;

  // variable para el proceso instancia de la bandeja
  procesoInstanciaModel: InstanceProcess[] = [];

  bandejaList: BandejasListData[] = [];

  instanceProcess: InstanceProcess = new InstanceProcess();

  isRotated: boolean = false;
  menuIcon: string = '../../../../assets/img/menuDesplegable.svg';

  // variable para la bandeja a seleccionar
  trayOptions: any[];
  selectedOption: any;
  spinner: boolean = false;

  displayModalUpdatePassword: boolean;

  // variable para obtener la informacion del usuario
  userInfo: UserInfoResponseDTO | null;
  user: User = new User();
  passwordInfo: UserUpdatePasswordDTO = new UserUpdatePasswordDTO();

  contadorEntrada: number = 0;
  contadorTramite: number = 0;
  contadorEnviados: number = 0;

  modalTittle = 'ACTUALICE SU CONTRASEÑA';

  passwordErrors: any = {};

  constructor(
    private titleService: Title,
    private inboxService: InboxService,
    private authService: AuthService,
    private dataShared: DataSharedService,
    private router: Router,
    private documentoService: DocumentoService,
    private instanceProcessService: InstanceProcessService,
    private messageService: MessageService,
    private userService: UserService,
    private spinnerService: NgxSpinnerService,
    private megamenuActionsService: MegamenuActionsService
  ) {
    this.titleService.setTitle(this.pageTitle);

    let userInfo: UserInfoResponseDTO | null = authService.getUserInfo();
    this.userSessionId = userInfo.id ?? '';

    this.trayOptions = [
      { name: 'Entrada (0)', value: 1, styleClass: "button-default" },
      { name: 'Tramite (0)', value: 2, styleClass: "button-default" },
      { name: 'Enviados (0)', value: 3, styleClass: "button-default" },
    ]; // { name: 'Consulta', value: 4, styleClass: "button-default" }
    this.selectedOption = 1;
  }

  ngOnInit(): void {
    if (this.userInfo !== null) {
      this.userInfo = this.authService.getUserInfo();
      this.user = this.userInfo;
      if (this.userInfo.firstLogin == true) {
        this.displayModalUpdatePassword = true;

        setTimeout(() => {
            this.megamenuActionsService.callInfoUser();
        }, 500);
      }
    }
    let dato = localStorage.getItem('modalPolítica');

    if (dato === 'false' && this.userInfo.firstLogin == false) {
      Swal.fire({
        title: 'RECUERDA LA POLÍTICA DE USO ACEPTABLE (PUA)',
        showConfirmButton: false,
        width: '800px',
        allowOutsideClick: false,
        allowEscapeKey: false,
        html:
          '<div id="modalPolitics" style="overflow-y: scroll;height: 30rem; width: auto; text-align: justify; line-height: 1.5;">' +
          '<p>Los activos informáticos de las Fuerzas Militares, implica la aceptación implícita por ' +
          'parte de los usuarios de estos, de las normas, políticas y estándares establecidos ' +
          'para garantizar la seguridad informática y el uso de los mismos, así como de los compromisos y ' +
          'responsabilidades adquiridas.</p>' +
          '<p>Los siguientes se consideran actos no autorizados o de obligatorio cumplimiento para el uso de los activos ' +
          'informáticos de las Fuerzas Militares y están expresamente prohibidos así:<br></p>' +
          '<ol>' +
          '<li>El intento o violación de los controles de seguridad establecidos para la protección de los activos ' +
          'informáticos de las FF.MM. </li>' +
          '<li>Realizar cualquier actividad que pudiera comprometer la seguridad de cualquier activo informático de las ' +
          'FF.MM.</li>' +
          '<li>El uso sin autorización de los activos informáticos de las Fuerzas Militares.</li>' +
          '<li>El uso no autorizado o impropio de la conexión al sistema. </li>' +
          '<li>Intentar evadir o violar la seguridad o autenticación de usuario de cualquier host, red o cuenta.</li>' +
          '<li>El uso indebido de las contraseñas, firmas digitales o dispositivos de autenticación.</li>' +
          '<b><li>Está prohibido a cualquier usuario acceder a servicios informáticos utilizando cuentas o medios de ' +
          'autenticación de otros usuarios. Aún con la autorización expresa del usuario propietario de la misma.</li></b>' +
          '<li>El almacenamiento, instalación, configuración ó uso de software ilegal o no autorizado o de datos no ' +
          'autorizados en los activos informáticos de las FF.MM.</li>' +
          '<li>Está prohibido el uso, distribución y ejecución de software o código malicioso que cause daño,' +
          'hostigamiento, molestias a personas, daño o alteración de información o traumatismos en la continuidad ' +
          'de los servicios informáticos ó vulnere la seguridad de los sistemas.</li>' +
          '<li>El hurto, robo, sustracción ó uso no autorizado de: datos, información, materiales, equipos y otros ' +
          'elementos pertenecientes a los activos informáticos de las FF.MM.</li>' +
          '<li>Está prohibido retirar de las instalaciones de las Fuerzas Militares o áreas bajo su administración o ' +
          'control, cualquier activo informático sin previa autorización.</li>' +
          '<li>El acceso, modificación o alteración no autorizada de componentes, datos o información de los activos ' +
          'informáticos de las FF.MM.</li>' +
          '<li>El uso de medios electrónicos, medios de almacenamiento, software, hardware, datos o información en ' +
          'medios digitales provenientes de fuentes no certificadas o de terceros sin la ' +
          'previa revisión o autorización del Administrador del Sistema y/o Oficial de Seguridad Informática.</li>' +
          '<li>El servicio de internet puede ser utilizado solamente con fines autorizados y legales. Se prohíbe toda ' +
          'transmisión, difusión, distribución o almacenamiento de cualquier material digital o impreso- en ' +
          'violación de cualquier ley o regulación aplicable. Esto incluye, sin limitación alguna, todo material ' +
          'protegido por los derechos de autor, marcas, secretos comerciales u otros derechos de prioridad ' +
          'intelectual usados sin la debida autorización, y todo material obsceno o pornográfico, difamatorio o que ' +
          'constituya una amenaza legal.</li>' +
          '<li>En el uso del correo electrónico, está prohibido: El Spam, el Troll, Mailbombing, reenvió o transmisión ' +
          'de mensajes de carácter no oficial ó la suscripción a otro usuario a una lista de correo sin su permiso.</li>' +
          '<li>Realizar por internet, o a través de los activos informáticos, cualquier actividad que pudiera ' +
          'potencialmente traer desprestigio a las Fuerzas Militares de Colombia.</li>' +
          '<li>Los mensajes contenidos en los correos electrónicos no pueden ser contrarios a las disposiciones del ' +
          'orden público, la moral, las buenas costumbres nacionales e internacionales y los usos y costumbres ' +
          'aplicables en internet y el respeto de los derechos de terceras personas.</li>' +
          '<li>Está prohibido el almacenamiento y reproducción de aplicaciones, programas, archivos de audio que no ' +
          'estén relacionados con las actividades propias de las funciones que cumple la dependencia o el usuario.</li>' +
          '<li>El usuario está de acuerdo en aceptar responsabilidad por todas las actividades realizadas con los ' +
          'activos informáticos bajo su responsabilidad y custodia o desde las cuentas asignadas ' +
          'para su acceso a los servicios informáticos de las Fuerzas Militares.</li>' +
          '<li>Está prohibido el intento o el hecho de agregar, remover o modificar información identificadora o de ' +
          'contenido en la red, que engañe o confunda al sistema o al usuario destinatario o ' +
          'suplante a otro usuario utilizando su información identificadora.</li>' +
          '<li>Las cuentas de red de las Fuerzas Militares operan con recursos compartidos. Está prohibido el uso ' +
          'abusivo de estos recursos por parte de un usuario en una forma tal que afecte ' +
          'negativamente el rendimiento de la misma.</li>' +
          '<li>Cualquier violación o sospecha de violación de las medidas o controles de seguridad de los sistemas de ' +
          'información, o de las políticas de seguridad informática para las Fuerzas ' +
          'Militares, debe ser reportada inmediatamente por quien conozca de ellas, al Oficial de Seguridad ' +
          'Informática de su respectiva Unidad, para los fines pertinentes.</li>' +
          '<li>En observancia de la Ley Estatutaria 1581 de 2012 “Por la cual se dictan disposiciones generales para la ' +
          'protección de datos personales”, dar cumplimiento a la Política de Datos ' +
          'Personales del Ejército Nacional, así como al Procedimiento de Recolección de Datos Personales.</li>' +
          '</ol>' +
          '</div>',
        footer: '<button type="button" class="btn btn-outline-primary" id="button-modal" hidden>Continuar</button>'
      });

      let divElement = document.getElementById('modalPolitics');

      divElement.addEventListener('scroll', function () {
        var scrollPosition = divElement.scrollTop;

        if (scrollPosition >= 1200) {
          let element = document.getElementById("button-modal");
          element.removeAttribute("hidden");
        }
      });

      document.getElementById('button-modal').onclick = function () {
        localStorage.setItem('modalPolítica', 'true');
        Swal.close();
      }
    }

    this.spinner = true;
    this.getInboxData();
    this.getCounts();
  }

  updateTrayOptions() {
    this.trayOptions = [
      { name: 'Entrada (' + this.contadorEntrada + ')', value: 1, styleClass: "button-default" },
      { name: 'Tramite (' + this.contadorTramite + ')', value: 2, styleClass: "button-default" },
      { name: 'Enviados (' + this.contadorEnviados + ')', value: 3, styleClass: "button-default" },
    ]
  }

  /**
   * Metodo para las opciones de la badeja que se desea ver
   * @param event
   */
  public onOptionChange(event: any) {
    this.spinner = true;
    switch (this.selectedOption) {
      case 1: this.getInboxData();
        break;
      case 2: this.getProcessingTray();
        break;
      case 3: this.getOutboxData();
        break;
      // case 4: this.getQueryTray();
      //   break;
    }
  }

  /**
   * Metodo para suscribirse al servicio y obtener la informacion de la bandeja de entrada
   * @param id del usuario en sesion
   */
  public getInboxData(id = this.userSessionId) {
    try {
      this.bandejaList = [];
      this.pageTitle = "DOCUMENTOS DE ENTRADA";
      this.inboxService.getInboxData(id).pipe(finalize(() => (this.spinner = false))).subscribe(data => {
        this.bandejaList = data;
      });
    } catch (error) {
      Swal.fire({
        position: 'center',
        icon: 'error',
        title: 'ERROR AL INTENTAR OBTENER LOS DOCUMENTOS DE LA BANDEJA DE ENTRADA',
        showConfirmButton: false,
        timer: 1500
      });
      this.spinner = false;
    }
  }

  /**
   * Metodo para suscribirse al servicio y obtener la informacion de la bandeja de tramite
   * @param id del usuario en sesion
   */
  public getProcessingTray(id = this.userSessionId) {
    try {
      this.bandejaList = [];
      this.pageTitle = "DOCUMENTOS EN TRAMITE";
      this.inboxService.getProcessingTray(id).pipe(finalize(() => (this.spinner = false))).subscribe(data => {
        this.bandejaList = data;
      });
    } catch (error) {
      Swal.fire({
        position: 'center',
        icon: 'error',
        title: 'ERROR AL INTENTAR OBTENER LOS DOCUMENTOS DE LA BANDEJA DE TRAMITE',
        showConfirmButton: false,
        timer: 1500
      });
      this.spinner = false;
    }
  }

  /**
   * Metodo para suscribirse al servicio y obtener la informacion de la bandeja de enviados
   * @param id del usuario en sesion
   */
  public getOutboxData(id = this.userSessionId) {
    try {
      this.bandejaList = [];
      this.pageTitle = "DOCUMENTOS ENVIADOS";
      this.inboxService.getOutboxData(id).pipe(finalize(() => (this.spinner = false))).subscribe(data => {
        this.bandejaList = data;
      });
    } catch (error) {
      Swal.fire({
        position: 'center',
        icon: 'error',
        title: 'ERROR AL INTENTAR OBTENER LOS DOCUMENTOS DE LA BANDEJA DE ENVIADOS',
        showConfirmButton: false,
        timer: 1500
      });
      this.spinner = false;
    }
  }

  /**
   * Metodo para suscribirse al servicio y obtener la informacion de la bandeja de consulta
   * @param id del usuario en sesion
   */
  public getQueryTray(id = this.userSessionId) {
    try {
      this.bandejaList = [];
      this.pageTitle = "DOCUMENTOS EN CONSULTA";
      this.inboxService.getQueryTray(id).pipe(finalize(() => (this.spinner = false))).subscribe(data => {
        this.procesoInstanciaModel = data;
      });
    } catch (error) {
      Swal.fire({
        position: 'center',
        icon: 'error',
        title: 'ERROR AL INTENTAR OBTENER LOS DOCUMENTOS DE LA BANDEJA DE CONSULTA',
        showConfirmButton: false,
        timer: 1500
      });
      this.spinner = false;
    }
  }

  public getCounts(id = this.userSessionId) {
    this.spinner = true;

    forkJoin({
      inboxData: this.inboxService.getInboxDataCount(id),
      processingTray: this.inboxService.getProcessingTrayCount(id),
      outBoxData: this.inboxService.getOutboxDataCount(id)
    }).pipe(
      finalize(() => {
        this.spinner = false;
      })
    ).subscribe({
      next: (result) => {
        this.contadorEntrada = result.inboxData;
        this.contadorTramite = result.processingTray;
        this.contadorEnviados = result.outBoxData;
        this.updateTrayOptions();
      },
      error: (err) => {
        console.error('Error En La Generacion De Los Counts', err);
      },
      complete: () => {
      }
    })
  }

  searchInstanceProcess(idInstanceProcess: number) {
    this.spinner = true;
    this.instanceProcessService.getById(idInstanceProcess)
      .subscribe(data => {
        this.instanceProcess = data;
        this.spinner = false;
        this.view();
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

  /**
   * Metodo para validar campos y actualizar contraseña
   * @returns
   */
  onSubmit() {
    this.displayModalUpdatePassword = false;
    // Validar que todos los campos estén completos
    if (
      !this.passwordInfo.oldPassword ||
      !this.passwordInfo.newPassword ||
      !this.passwordInfo.confirmNewPassword
    ) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Campos Obligatorios',
        detail: 'Por Favor Completa Todos Los Campos.',
      });
      this.displayModalUpdatePassword = true;
      return;
    }

    // Validar que las contraseñas coincidan
    if (
      this.passwordInfo.newPassword !== this.passwordInfo.confirmNewPassword
    ) {
      this.spinner = false;
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'La Nueva Contraseña Y La Confirmación No Coinciden.',
      });
      this.displayModalUpdatePassword = true;
      return;
    }

    this.spinner = true;
    this.passwordInfo.usuario = this.user;
    this.userService.updatePassword(this.passwordInfo).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Contraseña Actualizada Correctamente',
        });
        this.displayModalUpdatePassword = false;
        this.spinner = false;
        this.logout(); // Cierra la sesión
      },
      error: (error) => {
        if (error.status === 400) {
          this.spinner = false;
          this.displayModalUpdatePassword = true;
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'La Contraseña Antigua Es Incorrecta',
          });
        } else {
          this.spinner = false;
          this.displayModalUpdatePassword = true;
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No Se Logro Actualizar La Contraseña Del Usuario',
          });
        }
      },
    });

  }


  validatePassword(field: string) {
    const password = this.passwordInfo[field];
    const regex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!¡%*¿?&+])[A-Za-z\d@$!¡%*¿?&+]{8,}$/;

    if (!password) {
      this.passwordErrors[field] = '(Este Campo Es Obligatorio)';
    } else if (!regex.test(password)) {
      this.passwordErrors[field] = '(Debe Tener Al Menos 8 Caracteres Incluir Letras Números Y Un Carácter Especial [@$!¡%*¿?&+])';
    } else {
      this.passwordErrors[field] = null;
    }

    // Validar si las contraseñas nuevas coinciden
    if (field === 'confirmNewPassword' || field === 'newPassword') {
      if (this.passwordInfo.newPassword !== this.passwordInfo.confirmNewPassword) {
        this.passwordErrors.confirmNewPassword = '(Las Contraseñas No Coinciden)';
      } else {
        this.passwordErrors.confirmNewPassword = null;
      }
    }
  }

  /**
   * Metodo para cerrar la sesion del usuario
   */
  public logout() {
    this.spinnerService.show();
    this.authService.deleteInfoSession();
    setTimeout(() => {
      this.spinnerService.hide();
      this.router.navigate(['/login']);
    }, 1200);
  }
}
