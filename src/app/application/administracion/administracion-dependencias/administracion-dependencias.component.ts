import { TrdService } from './../../../service/trd/trd.service';
import { DependenciaTrdService } from './../../../service/dependenciaTrd/dependencia-trd.service';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  ConfirmEventType,
  ConfirmationService,
  MessageService,
  TreeNode,
} from 'primeng/api';

import { Dependence } from 'src/app/models/dependence/dependence.model';
import { DependenceService } from 'src/app/service/dependence/dependence.service';
import { UserService } from 'src/app/service/user/user.service';
import { User } from 'src/app/models/user/user.model';
import { DepartmentService } from 'src/app/service/department/department.service';
import { Department } from 'src/app/models/department/department.model';
import { MunicipalityService } from 'src/app/service/municipality/municipality.service';
import { Municipality } from 'src/app/models/municipality/municipality.model';
import { DependenceSave } from 'src/app/models/dependence/dependence-save.model';
import { DependenceView } from 'src/app/models/dependence/dependence-view.model';
import { DependenceList } from 'src/app/models/dependence/dependence-list.model';
import { AuthService } from 'src/app/service/auth/auth.service';
import { UsuariosList } from '../../dto/administracionUsuariosDTO/UsuariosList';
import { Trd } from 'src/app/models/trd/trd.model';
import { DependenceTrd } from 'src/app/models/dependenceTrd/dependenceTrd.model';
import { InstanceProcessService } from 'src/app/service/instanceProcess/instance-process.service';
import { DocumentosAsignados } from '../../dto/instanceProcessDTO/DocumentosAsignados';
import { JefeDependencia } from '../../dto/dependenciaDTO/JefeDependencia';
import { UserInfoResponseDTO } from '../../dto/auth/user-info-response-dto';

@Component({
  selector: 'app-administracion-dependencias',
  templateUrl: './administracion-dependencias.component.html',
  styleUrls: ['./administracion-dependencias.component.css'],
  providers: [MessageService, ConfirmationService],
})
export class AdministracionDependenciasComponent implements OnInit {
  // variables para titulos
  pageTitle = 'ADMINISTRACIÓN DE DEPENDENCIAS';
  modalTittle = '';

  // objeto vacio de dependencias
  dependence: DependenceSave = new DependenceSave();
  dependenceView: DependenceView = new DependenceView();
  // dependence: Dependence = new Dependence();
  depSelected: Dependence = new Dependence();
  departmentSelected: Department = new Department();
  municipalitySelected: Municipality = new Municipality();
  userSelected: User = new User();

  // variable para el modal de dependencias
  displayModalDependence: boolean;

  // variable para el modal de usuarios
  displayModalUser: boolean;
  userSelectedInModal: string = '';
  showInputDialog: boolean = false;
  autoDisplay: boolean = false;
  showUnidadSuperior: boolean = false;
  spinner: boolean = false;

  // variables para los objetos en arreglo
  userModel: UsuariosList[] = [];
  dependenceModel: DependenceList[] = [];
  dependenceOptions: DependenceList[] = [];
  departmentModel: Department[] = [];
  municipalityModel: Municipality[] = [];

  isRotated: boolean = false;
  menuIcon: string = '/assets/img/menuDesplegable.svg';

  userInfo: UserInfoResponseDTO | null;
  userSessionRole: string;
  disableInputsAdmin: boolean = true;

  displayModalTrd: boolean = false;
  trds: TreeNode[] = []; // Estructura original del arbol en formato TreeNode
  filteredTrds: TreeNode[] = []; // Arbol filtrado
  selectedTrds: TreeNode[] = [];
  loading: boolean = false;
  dependenceTrd: DependenceView = new DependenceView();

  treeKey = 0;

  displayModalDocumentsAsig: boolean = false;
  displayModalJefeDeps: boolean = false;
  documentsAsig: DocumentosAsignados[] = [];
  depsJefe: JefeDependencia[] = [];

  constructor(
    private userService: UserService,
    private dependenceService: DependenceService,
    private departmentService: DepartmentService,
    private municipalityService: MunicipalityService,
    public router: Router,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private authService: AuthService,
    private trdService: TrdService,
    private dependenciaTrdService: DependenciaTrdService,
    private instanceProcessService: InstanceProcessService
  ) {
    if (this.userInfo !== null) {
      this.userInfo = authService.getUserInfo();
      this.userSessionRole = this.userInfo.rol
        ? this.userInfo.rol.nombre
        : '';
    }
  }

  ngOnInit(): void {
    if (this.userSessionRole == 'Administrador') {
      this.disableInputsAdmin = false;
    }
    this.loadData();
  }

  /**
   * Metodo para cargar la informacion necesaria del formulario
   */
  loadData() {
    this.spinner = true;
    this.dependenceService.getAllActiveDependence().subscribe((response) => {
      this.dependenceModel = response;
      this.dependenceOptions = response;
      this.spinner = false;
    });

    this.userService.getAllActiveUsersList().subscribe((response) => {
      this.userModel = response;
    });

    this.departmentService.getAll().subscribe((response) => {
      this.departmentModel = response;
    });
  }

  /**
   * Metodo para obtener los municipios de una dependencia
   * @param department
   */
  loadMunicipality(department: Department) {
    this.municipalityService.getById(department.id).subscribe((response) => {
      this.municipalityModel = response;
      this.spinner = false;
      this.displayModalDependence = true;
    });
  }

  /**
   * Metodo para crear una nueva dependencia
   */
  newDependence() {
    this.dependenceView = new DependenceView();
    this.departmentSelected = new Department();
    this.municipalitySelected = new Municipality();
    this.autoDisplay = false;
    this.displayModalDependence = true;
    this.dependenceView.isActive = true;
    this.modalTittle = 'Crear Dependencia';
  }

  /**
   * Metodo para editar una dependencia
   * @param dependence
   */
  editDependence(dependence: DependenceView) {
    this.spinner = true;
    this.autoDisplay = true;
    this.dependenceService
      .getByDependenceView(dependence.id)
      .subscribe((data) => {
        this.dependenceView = data;
        if (this.dependenceView.estado === 1) {
          this.dependenceView.isActive = true;
        } else {
          this.dependenceView.isActive = false;
        }
        this.departmentSelected = new Department();
        this.municipalitySelected = new Municipality();
        if (this.dependenceView.municipio) {
          this.departmentSelected.id = this.dependenceView.departamentoId;
          this.municipalitySelected.id = this.dependenceView.municipioId;
          this.loadMunicipality(this.departmentSelected);
        }
      });
    this.modalTittle = 'Editar Dependencia';
  }

  trdList(dependence: DependenceView) {
    this.dependenceTrd = dependence;
    this.displayModalTrd = true;
    this.loading = true;
    this.spinner = true;

    this.trdService.getTreeList().subscribe((data) => {
      // Transformamos los datos a formato TreeNode
      this.trds = this.transformToTreeNodeParent(data);
      this.filteredTrds = [...this.trds]; // Inicializamos el árbol filtrado con el original

      // Ordenamos los nodos por el código
      this.sortTreeNodes(this.filteredTrds);
    });

    // Se seleccionan las dependencias que ya tenga guardadas
    this.dependenciaTrdService
      .selectedAllByDependence(dependence.id)
      .subscribe((data) => {
        this.selectedTrds = data;
        this.loading = false;
        this.spinner = false;
      });
  }

  onSelectionChange(event: any) {
    this.selectedTrds = event;

    // Recorremos todos los nodos y deseleccionamos el padre si ninguno de sus hijos está seleccionado
    const updateParentSelection = (node: TreeNode) => {
      if (node.children && node.children.length > 0) {
        node.children.forEach(updateParentSelection);

        const allChildrenDeselected = node.children.every(
          child => !this.selectedTrds.includes(child)
        );

        if (allChildrenDeselected) {
          this.selectedTrds = this.selectedTrds.filter(n => n !== node);
        }
      }
    };

    this.filteredTrds.forEach(updateParentSelection);

    this.selectedTrds = [...this.selectedTrds];
  }

  // Función para ordenar el arbol
  sortTreeNodes(nodes: TreeNode[]) {
    // Ordena los nodos por el código
    nodes.sort((a, b) => {
      const codeA = a.data.codigo;
      const codeB = b.data.codigo;
      return codeA - codeB; // Orden ascendente por código
    });

    // Ahora ordenamos los hijos de cada nodo recursivamente
    nodes.forEach((node) => {
      if (node.children && node.children.length > 0) {
        this.sortTreeNodes(node.children); // Llamada recursiva para los hijos
      }
    });
  }

  // Funcion para transformar de Trd a TreeNode
  transformToTreeNodeParent(trds: Trd[]): TreeNode[] {
    return trds.map((trd) => ({
      label: `${trd.codigo} - ${trd.nombre}`, // Concatenamos codigo y nombre en la etiqueta
      key: trd.codigo, // Colocamos el codigo de la Trd como llave
      data: trd, // Guardamos la entidad original como 'data'
      //selectable: trd.children.length > 0 ? false : true,
      children: trd.children ? this.transformToTreeNodeChildren(trd.children) : [], // Recursion para los hijos
    }));
  }

  // Funcion para transformar de Trd a TreeNode
  transformToTreeNodeChildren(trds: Trd[]): TreeNode[] {
    return trds.map((trd) => ({
      label: `${trd.codigo} - ${trd.nombre}`, // Concatenamos codigo y nombre en la etiqueta
      key: trd.codigo, // Colocamos el codigo de la Trd como llave
      data: trd, // Guardamos la entidad original como 'data'
      children: trd.children ? this.transformToTreeNodeChildren(trd.children) : [], // Recursion para los hijos
    }));
  }


  // Funcion para transformar TreeNode a DependenciaTrd
  transformToDepTrd(nodes: TreeNode[]): DependenceTrd[] {
    return nodes.map((node) => ({
      serie: node.parent?.data.id ? node.parent.data : null,
      subSerie: node.data.id ? node.data : null
    }));
  }

  saveTrds() {
    this.displayModalTrd = false;
    this.spinner = true;
    this.dependenciaTrdService.save(this.dependenceTrd.id, this.transformToDepTrd(this.selectedTrds), false).subscribe((data) => {
      if (data) {
        this.spinner = false;
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Trds Actualizadas Con Éxito',
        });
      } else {
        this.spinner = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No Se Logro Actualizar las Trds',
        });
      }
    });
  }

  selectAllTrds() {
    this.displayModalTrd = false;
    this.spinner = true;
    this.dependenciaTrdService.save(this.dependenceTrd.id, [], true).subscribe(data => {
      if (data) {
        this.spinner = false;
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Trds Actualizadas Con Éxito',
        });
      } else {
        this.spinner = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No Se Logro Actualizar las Trds',
        });
      }
    });
  }

  get blockedFields(): boolean {
    return this.disableInputsAdmin && this.modalTittle === 'Editar Dependencia';
  }

  /**
   * Metodo para validar el departamento seleccionado y enviarlo
   * para cargar los municipios
   * @param $event
   */
  onDepartmentChange($event) {
    this.loadMunicipality(this.departmentSelected);
  }

  /**
   * Metodo para extraer el municipio seleccionado
   * @param $event
   */
  onMunipalityChange($event) {
    this.dependence.municipioId = this.municipalitySelected.id;
  }

  /**
   * Metodo para extraer el usuario seleccionado en el modal
   * @param user
   */
  userSelectedModal(user: User) {
    if (this.userSelectedInModal == 'jefeDependencia') {
      this.dependenceView.usuarioJefe = user.nombre;
      this.dependenceView.usuarioJefeId = user.id;
      this.dependenceView.usuarioJefeEstado = Number(user.estado);
    } else if (this.userSelectedInModal == 'jefeEncargado') {
      this.dependenceView.usuarioJefeEncargado = user.nombre;
      this.dependenceView.usuarioJefeEncargadoId = user.id;
      this.dependenceView.usuarioJefeEstado = Number(user.estado);
    } else if (this.userSelectedInModal == 'usuarioRegistro') {
      this.dependenceView.usuarioRegistro = user.nombre;
      this.dependenceView.usuarioRegistroId = user.id;
      this.dependenceView.usuarioJefeEstado = Number(user.estado);
    }

    this.displayModalUser = false;
  }

  /**
   * Metodo para validar si tiene informacion el input del usuario
   */
  onUserInputChange() {
    // Verifica si el nombre del jefe está vacío
    if (!this.dependenceView.usuarioJefe) {
      this.dependenceView.usuarioJefe = null;
    } else if (!this.dependenceView.usuarioJefeEncargado) {
      this.dependenceView.usuarioJefeEncargado = null;
    }
  }

  /**
   * Meteodo para mostrar el modal de seleccionar usuarios
   * @param event
   */
  showModalUser(event: string) {
    this.displayModalUser = true;
    this.userSelectedInModal = event;

    if (this.userSelectedInModal == 'jefeDependencia') {
      this.userSelected.id = this.dependence.usuarioJefe;
    } else if (this.userSelectedInModal == 'jefeEncargado') {
      this.userSelected.id = this.dependence.usuarioJefeEncargado;
    } else if (this.userSelectedInModal == 'usuarioRegistro') {
      this.userSelected.id = this.dependence.usuarioRegistro;
    }
  }

  validateDocAsigned() {
    this.displayModalDependence = false;
    this.spinner = true;
    this.mapViewToModel();
    if (this.dependence.id) {
      this.instanceProcessService
        .getDocumentosAsignados(this.dependence.id)
        .subscribe(data => {
          this.documentsAsig = data;
          if (data.length > 0) {
            this.spinner = false;
            this.displayModalDependence = true;
            this.displayModalDocumentsAsig = true;
          } else {
            this.onSubmit();
          }
        });
    } else {
      this.onSubmit();
    }

  }

  /**
 * Metodo para guardar una dependencia editada o creada
 */
  onSubmit() {
    // 1) Mapear valores de la vista al modelo
    this.mapViewToModel();

    // 2) Estado on/off
    this.dependence.estado = this.dependenceView.isActive ? 1 : 0;

    // ---- Crear ----
    if (this.modalTittle === 'Crear Dependencia') {
      if (!this.validateForm(this.dependenceView)) return;

      this.displayModalDependence = false;
      this.spinner = true;

      const codigoUnico = this.isCodigoUnico(this.dependence.codigo);
      if (!codigoUnico) return this.warnCodigoDuplicadoOnCreate();

      this.dependenceService.save(this.dependence).subscribe({
        next: () => {
          this.spinner = false;
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Dependencia Creada Con Éxito',
          });
          this.loadData();
        },
        error: () => this.handleGenericErrorOnCreate(),
      });
      return;
    }

    // ---- Actualizar ----
    if (!this.validateForm(this.dependenceView)) return;

    this.spinner = true;
    this.displayModalDependence = false;

    this.dependence.id = this.dependenceView.id;

    // Reglas de padreId (si existe)
    if (this.dependence.padreId) {
      // No se puede seleccionar a sí misma
      if (this.dependence.padreId === this.dependence.id) {
        return this.warnUnidadSuperior('Seleccione Otra Unidad Superior', 'No Se Puede Seleccionar Asi Misma');
      }
      // Unidad superior debe estar habilitada
      if (!this.dependence.padreEstado) {
        return this.warnUnidadSuperior('Seleccione Otra Unidad Superior', 'No Se Puede Seleccionar Una Unidad Inhabilitada');
      }
    }

    // Reglas de jefe usuario
    // Caso A: usuarioJefeEstado == null  -> permitir
    // Caso B: usuarioJefeEstado != null  -> debe ser true
    if (this.dependence.usuarioJefeEstado === null) {
      // sigue con update (sin loading adicional en 412/409)
      return this.attemptUpdate(false);
    } else {
      if (!this.dependence.usuarioJefeEstado) {
        this.spinner = false;
        this.displayModalDependence = true;
        return this.messageService.add({
          severity: 'warn',
          summary: 'Seleccione Otro Jefe De Dependencia',
          detail: 'No Se Puede Seleccionar Un Usuario Inhabilitado',
        });
      }
      // usuarioJefeEstado === true -> sigue con update (con loading adicional en 412/409)
      return this.attemptUpdate(true);
    }
  }

  /* =========================
   *        Helpers
   * ========================= */

  private mapViewToModel(): void {

    this.dependenceView.departamentoId = this.departmentSelected.id;
    this.dependenceView.municipioId = this.municipalitySelected.id;

    this.dependence.id = this.dependenceView.id;
    this.dependence.codigo = this.dependenceView.codigo;
    this.dependence.municipioId = this.dependenceView.municipioId;
    this.dependence.direccion = (this.dependenceView.direccion ?? '').toUpperCase();
    this.dependence.nombre = (this.dependenceView.nombre || '').toUpperCase();
    this.dependence.padreId = this.dependenceView.padreId;
    this.dependence.sigla = (this.dependenceView.sigla || '').toUpperCase();
    this.dependence.usuarioJefe = this.dependenceView.usuarioJefeId;
    this.dependence.usuarioJefeEstado = this.dependenceView.usuarioJefeEstado;
    this.dependence.padreEstado = this.dependenceView.padreEstado;
    this.dependence.usuarioJefeEncargado = this.dependenceView.usuarioJefeEncargadoId;
    this.dependence.usuarioRegistro = this.dependenceView.usuarioRegistroId;
  }

  private isCodigoUnico(codigo: number, excludeId?: number): boolean {
    let unico = true;
    this.dependenceOptions.forEach(dep => {
      if (dep.codigo == codigo && (excludeId == null || dep.id != excludeId)) {
        unico = false;
      }
    });
    return unico;
  }

  /* -------- Crear: mensajes de conveniencia -------- */
  private warnCodigoDuplicadoOnCreate(): void {
    this.spinner = false;
    this.displayModalDependence = true;
    this.messageService.add({
      severity: 'warn',
      summary: 'Digite Otro Código',
      detail: 'El Código Ya Existe En El Sistema',
    });
  }

  private handleGenericErrorOnCreate(): void {
    this.spinner = false;
    this.displayModalDependence = true;
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: 'No Se Logro Crear La Dependencia',
    });
  }

  /* -------- Actualizar -------- */
  private attemptUpdate(useLoadingForDialogs: boolean): void {
    const codigoUnico = this.isCodigoUnico(this.dependence.codigo, this.dependence.id);
    if (!codigoUnico) {
      this.spinner = false;
      this.displayModalDependence = true;
      return this.messageService.add({
        severity: 'warn',
        summary: 'Digite Otro Código',
        detail: 'El Código Ya Existe En El Sistema',
      });
    }

    this.dependenceService.update(this.dependence).subscribe({
      next: (response) => this.handleUpdateResponse(response, useLoadingForDialogs),
      error: () => {
        this.spinner = false;
        this.displayModalDependence = true;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No Se Logro Actualizar La Dependencia',
        });
      },
    });
  }

  private handleUpdateResponse(response: any, useLoadingForDialogs: boolean): void {
    this.spinner = false;

    // Mensaje del backend (mantiene exactamente el comportamiento original)
    this.messageService.add({
      severity: response.severity,
      summary: response.summary,
      detail: response.detail,
      life: response.life
    });

    switch (response.state) {
      case 409:
        // jefe dependencias
        this.displayModalDependence = true;
        this.displayModalJefeDeps = true;

        if (useLoadingForDialogs) this.loading = true;
        this.dependenceService
          .getJefeDependencia(this.dependence.usuarioJefe)
          .subscribe(data => {
            this.depsJefe = data;
            if (useLoadingForDialogs) this.loading = false;
          });
        break;

      case 200:
        // todo bien
        // En una de las ramas originales se cerraban modales extra:
        if (useLoadingForDialogs) {
          this.displayModalDocumentsAsig = false;
          this.displayModalJefeDeps = false;
          this.displayModalDependence = false;
        }
        this.loadData();
        break;

      case 500:
        // fallo en el servidor
        this.displayModalDependence = true;
        break;

      default:
        this.displayModalDependence = true;
        break;
    }
  }

  private warnUnidadSuperior(summary: string, detail: string): void {
    this.spinner = false;
    this.displayModalDependence = true;
    this.messageService.add({
      severity: 'warn',
      summary,
      detail,
    });
  }


  // Funcion para validar el formulario
  validateForm(dependence: DependenceView): boolean {
    if (dependence.codigo == null || dependence.codigo == undefined) {
      this.spinner = false;
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite El Código De La Dependencia',
      });
      return false;
    }

    if (dependence.nombre == null || dependence.nombre == undefined) {
      this.spinner = false;
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite El Nombre De La Dependencia',
      });
      return false;
    }

    if (dependence.sigla == null || dependence.sigla == undefined) {
      this.spinner = false;
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite La Sigla De La Dependencia',
      });
      return false;
    }

    if (dependence.usuarioJefe == null || dependence.usuarioJefe == undefined) {
      this.spinner = false;
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Seleccione El Jefe De La Dependencia',
      });
      return false;
    }

    if (dependence.municipioId == null || dependence.municipioId == undefined) {
      this.spinner = false;
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Seleccione El Departamento Y El Municipio De La Dependencia',
      });
      return false;
    }

    if (dependence.direccion == null || dependence.direccion == undefined) {
      this.spinner = false;
      this.messageService.add({
        severity: 'warn',
        summary: 'Llene Todos Los Campos Del Formulario',
        detail: 'Digite La Dirección De La Dependencia',
      });
      return false;
    }
    return true;
  }
  //
}
