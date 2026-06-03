import { DataSharedService } from 'src/app/service/dataShared/data-shared.service';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ConfirmationService, MessageService, TreeNode } from 'primeng/api';
import { Dependence } from 'src/app/models/dependence/dependence.model';
import { User } from 'src/app/models/user/user.model';
import { DependenceService } from 'src/app/service/dependence/dependence.service';
import { UserService } from 'src/app/service/user/user.service';
import { UserByDependenceDTO } from 'src/app/application/dto/userByDependenceDTO/userByDependenceDTO';
import { FavoriteUserService } from 'src/app/service/favorite-user/favorite-user.service';

@Component({
  selector: 'app-tree-dependence-users',
  templateUrl: './tree-dependence-users.component.html',
  styleUrls: ['./tree-dependence-users.component.css'],
  providers: [MessageService, ConfirmationService],
})
export class TreeDependenceUsersComponent implements OnInit {

  @Output() userAsigned = new EventEmitter<User>(); // Emite el usuario seleccionado al componente que lo implemente
  @Output() recargarUsuFav = new EventEmitter<boolean>(); // Permite recargar el componente de usuarios favoritos
  @Input() isFirma: boolean = false; // Utilizado para saber si el documento sera asignado a un usuario para firmar

  searchTerm: string = '';  // Termino de busqueda
  dependences: TreeNode[] = [];  // Estructura original del arbol en formato TreeNode
  dep: Dependence = new Dependence();
  filteredDependences: TreeNode[] = [];  // Arbol filtrado
  loading: boolean = false;
  users: UserByDependenceDTO[] = [];
  filteredUsers: TreeNode[] = [];
  userSelected: User = new User();
  spinner: boolean = false;

  constructor(
    private dependenceService: DependenceService,
    private usuarioService: UserService,
    private dataShared: DataSharedService,
    private usuarioFavService: FavoriteUserService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
  ) { }

  ngOnInit(): void {
    this.loading = true;
    this.loadData();
  }

  loadData() {
    this.dependenceService.getTreeNode().subscribe(data => {
      this.filteredDependences = data;
      this.loading = false;
    });
  }


  // Funcion para transformar tu entidad a TreeNode
  transformToTreeNode(dependences: Dependence[]): TreeNode[] {
    return dependences.map(dep => ({
      key: String(dep.codigo),
      label: `${dep.sigla} - ${dep.nombre}`,  // Concatenamos sigla y nombre en la etiqueta
      data: dep,  // Guardamos la entidad original como 'data'
      selectable: true,
      children: dep.children ? this.transformToTreeNode(dep.children) : []  // Recursion para los hijos
    }));
  }

  // Evento de seleccion de un nodo
  nodeSelect(dependence: TreeNode) {
    //dependence.children = null;
    dependence.parent = null;
    this.dep = dependence.data;
    this.users = [];
    this.spinner = true;
    this.usuarioService.getAllByDependence(this.dep.id).subscribe(data => {
      this.users = data;
      this.filteredUsers = data.map(users => ({
        label: users.nombre,
        data: users,
        leaf: true,
        selectable: true
      }));
      this.spinner = false;
    });
  }

  onChange($event) {
    this.dataShared.setUserAsigned(this.userSelected);
    this.userAsigned.emit(this.userSelected); // Usuario seleccionado
  }

  saveUserFav(favUserId: number) {
    this.spinner = true;
    this.usuarioFavService.save(favUserId).subscribe(data => {
      this.spinner = false;
      if (data.response) {
        this.messageService.add({
          severity: data.severity,
          summary: data.summary,
          detail: data.detail,
          life: data.life
        });
        this.recargarUsuFav.emit(true);
      } else {
        this.messageService.add({
          severity: data.severity,
          summary: data.summary,
          detail: data.detail,
          life: data.life
        });
      }
    }, error => {
      this.spinner = false;
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No Se Logro Agregar El Usuario Como Favorito',
        life: 5000
      });
    });
  }
}
