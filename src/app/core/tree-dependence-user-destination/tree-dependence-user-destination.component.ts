import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { TreeNode } from 'primeng/api';
import { UserByDependenceDTO } from 'src/app/application/dto/userByDependenceDTO/userByDependenceDTO';
import { Dependence } from 'src/app/models/dependence/dependence.model';
import { User } from 'src/app/models/user/user.model';
import { DependenceService } from 'src/app/service/dependence/dependence.service';
import { FavoriteUserService } from 'src/app/service/favorite-user/favorite-user.service';
import { UserService } from 'src/app/service/user/user.service';

@Component({
  selector: 'app-tree-dependence-user-destination',
  templateUrl: './tree-dependence-user-destination.component.html',
  styleUrls: ['./tree-dependence-user-destination.component.css'],
})
export class TreeDependenceUserDestinationComponent implements OnInit {

  @Output() userDestination = new EventEmitter<User>(); // Emite el usuario seleccionado al componente que lo implemente
  @Output() depDestination = new EventEmitter<Dependence>(); // Emite la dependencia seleccionada al componente que lo implemente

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
    this.depDestination.emit(this.dep); // Emitimos la dependencia seleccionada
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
    this.userDestination.emit(this.userSelected); // Emitimos el usuario seleccionado
  }
}
