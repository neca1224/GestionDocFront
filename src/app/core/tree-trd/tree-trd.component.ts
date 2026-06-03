import { DataSharedService } from 'src/app/service/dataShared/data-shared.service';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { TreeNode } from 'primeng/api';
import { Trd } from 'src/app/models/trd/trd.model';
import { DependenciaTrdService } from 'src/app/service/dependenciaTrd/dependencia-trd.service';
import { TrdService } from 'src/app/service/trd/trd.service';
import { AuthResponseDTO } from 'src/app/application/dto/auth/auth-response-dto';
import { UtilService } from 'src/app/service/util/util.service';
import { User } from 'src/app/models/user/user.model';
import { AuthService } from 'src/app/service/auth/auth.service';
import { UserInfoResponseDTO } from 'src/app/application/dto/auth/user-info-response-dto';

@Component({
  selector: 'app-tree-trd',
  templateUrl: './tree-trd.component.html',
  styleUrls: ['./tree-trd.component.css'],
})
export class  TreeTrdComponent implements OnInit {
  @Output() trd = new EventEmitter<Trd>(); // Emite la trd seleccionada al componente que lo implemente
  @Output() close = new EventEmitter<void>(); // Cerrar el componente

  searchTerm: string = ''; // Termino de busqueda
  trds: TreeNode[] = []; // Estructura original del arbol en formato TreeNode
  filteredTrds: TreeNode[] = []; // Arbol filtrado
  loading: boolean = false;
  // variable para obtener la informacion del usuario
  userInfo: UserInfoResponseDTO | null;
  userSessionDepId: number = 0;

  constructor(
    private trdDependenceService: DependenciaTrdService,
    private authService: AuthService,
  ) {
    if (this.userInfo !== null) {
      this.userInfo = authService.getUserInfo();
      this.userSessionDepId = this.userInfo ? this.userInfo.dependencia.id : 0;
    }
  }

  ngOnInit(): void {
    this.loading = true;
    this.loadData();
  }

  loadData() {
    this.trdDependenceService.getAllByDependence(this.userSessionDepId).subscribe((data) => {
      this.filteredTrds = [...data];
      // Ordenamos los nodos por el código
      this.sortTreeNodes(this.filteredTrds);
      this.filteredTrds = this.eliminarDuplciadosSinHijos(this.filteredTrds)
      this.loading = false;
    });
  }

  eliminarDuplciadosSinHijos(nodos: any[]): any[]{
    const mapa = new Map<number, any>();
    nodos.forEach(nodo => {
      const id = nodo.data?.id;
      const tieneHijos = nodo.children && nodo.children.length > 0;

      if(!mapa.has(id)){
        mapa.set(id, nodo);
      }else{
        const existente = mapa.get(id);
        const existenteConHijos = existente.children && existente.children.length > 0;

        if(tieneHijos && !existenteConHijos){
          mapa.set(id, nodo);
        }
      }
    });
    return Array.from(mapa.values());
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

  // Evento de seleccion de un nodo
  nodeSelect(trd: TreeNode) {
    // bloquea la seleccion del primer nodo
    if (trd.children && trd.children.length > 0) {
      return;
    }

    trd.children = null;
    trd.parent = null;
    // Emite el nodo seleccionado
    this.trd.emit(trd.data); // Emitimos la entidad original
    this.close.emit();
  }

  closeComponent() {
    this.close.emit(); // Emite un evento cerrar el componente
  }

  // removeDuplicateTreeNodes(nodes: TreeNode[], seen = new Set<string>()): TreeNode[] {
  //   const uniqueNodes: TreeNode[] = [];

  //   for (const node of nodes) {
  //     if (!node.key) {
  //       console.warn('Nodo sin key encontrada:', node);
  //       continue;
  //     }

  //     if (!seen.has(node.key)) {
  //       seen.add(node.key);

  //       const newNode: TreeNode = {
  //         ...node,
  //         children: node.children
  //           ? this.removeDuplicateTreeNodes(node.children, seen)
  //           : undefined
  //       };

  //       uniqueNodes.push(newNode);
  //     }
  //   }

  //   return uniqueNodes;
  // }

}