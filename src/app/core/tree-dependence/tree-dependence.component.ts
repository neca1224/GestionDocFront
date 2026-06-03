import { Component, EventEmitter, OnInit, Output, Input } from '@angular/core';
import { TreeNode, MessageService, MenuItem } from 'primeng/api';
import { Dependence } from 'src/app/models/dependence/dependence.model';
import { DependenceService } from 'src/app/service/dependence/dependence.service';

@Component({
  selector: 'app-tree-dependence',
  templateUrl: './tree-dependence.component.html',
  styleUrls: ['./tree-dependence.component.css'],
  providers: [MessageService]
})
export class TreeDependenceComponent implements OnInit {

  @Output() dependence = new EventEmitter<Dependence>(); // Emite la dependencia seleccionada al componente que lo implemente
  @Input('checkDependences') checkDependences: Dependence[] = [];
  @Output() close = new EventEmitter<void>(); // Cerrar el componente
  @Output() selectedDependencesChange = new EventEmitter<Dependence[]>(); // Emite las dependencias seleccionadas

  searchTerm: string = '';  // Termino de busqueda
  filteredDependences: TreeNode[] = [];  // Arbol 
  selectedDependences: any;  // Nodos seleccionados
  items: MenuItem[];
  loading: boolean = false;
  showViewNode: boolean = false;
  zIndex:number= 100000;
  @Input() showCheckboxes: boolean = false;
  constructor(private dependenceService: DependenceService, private messageService: MessageService) { }

  ngOnInit(): void {
    this.loading = true;
    this.loadData();

    this.items = [
      { label: 'Detalles', icon: 'pi pi-search', command: (event) => this.showViewNode=true }
    ];
  }

  loadData() {
    this.dependenceService.getTreeNode().subscribe(data => {
      this.filteredDependences = data;
      this.loading = false;
      if(this.checkDependences && this.checkDependences.length>0){
        this.selectedDependences = this.transformToTreeNode(this.checkDependences);
      }
    });
  }

  // Funcion para transformar a TreeNode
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
    dependence.children = null;
    dependence.parent = null;
    // Emite el nodo seleccionado
    this.dependence.emit(dependence.data); // Emitimos la entidad original
    this.close.emit();
  }

  // Método para emitir las dependencias seleccionadas
  emitSelectedDependences() {
    const selectedDependencies = this.selectedDependences.map(node => node.data as Dependence);
    // Valor recomendado es 10
    if (this.selectedDependences.length > 1000) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail:
          'No Se Puede Seleccionar Mas De Mil Dependencias.',
      });
    } else {
      this.selectedDependencesChange.emit(selectedDependencies); // Emite las dependencias seleccionadas
      this.close.emit();
    }

  }

  closeComponent() {
    this.close.emit();  // Emite el evento para cerrar el componente
  }
}
