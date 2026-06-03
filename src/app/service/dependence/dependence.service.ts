import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TreeNode } from 'primeng/api';
import { JefeDependencia } from 'src/app/application/dto/dependenciaDTO/JefeDependencia';
import { TimeResponseDTO } from 'src/app/application/dto/timeDTO/TimeResponseDTO';
import { DependenceList } from 'src/app/models/dependence/dependence-list.model';
import { DependenceSave } from 'src/app/models/dependence/dependence-save.model';
import { DependenceUpdate } from 'src/app/models/dependence/dependence-update.model';
import { DependenceView } from 'src/app/models/dependence/dependence-view.model';
import { Dependence } from 'src/app/models/dependence/dependence.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class DependenceService {

  constructor(private http: HttpClient) { }

  /**
   * Metodo para obtener el arbol de dependencias
   * @returns
   */
  public getTreeNode() {
    return this.http.get<TreeNode[]>(UrlPaths.DEPENDENCIA_CONSULT_TREE_NODE);
  }

  /**
   * Metodo para obtener el arbol de dependencias
   * @returns
   */
  public getTree() {
    return this.http.get<Dependence[]>(UrlPaths.DEPENDENCIA_CONSULT_TREE);
  }

  /**
   * Metodo para obtener todas las dependencias
   * @returns
   */
  public getAllActiveDependence() {
    return this.http.get<DependenceList[]>(UrlPaths.DEPENDENCIA_CONSULT);
  }

  /**
   * Metodo para buscar una dependencia por su id
   * @param id de la dependencia a buscar
   * @returns
   */
  public getById(id: number) {
    const options = {
      params: new HttpParams().set('id', id),
    };
    return this.http.get<Dependence>(UrlPaths.DEPENDENCIA_SEARCH_ID, options);
  }

  /**
   * Metodo para buscar el padre una dependencia por su id
   * @param id de la dependencia a buscar
   * @returns
   */
  public getPadre(id: number) {
    const options = {
      params: new HttpParams().set('id', id),
    };
    return this.http.get<Dependence>(UrlPaths.DEPENDENCIA_SEARCH_PADRE, options);
  }

  /**
   * Metodo para editar y guardar una nueva dependencia
   * @param dependence la dependencia a guardar
   * @returns
   */
  // public save(dependence: Dependence) {
  //   return this.http.post<Dependence>(UrlPaths.DEPENDENCIA_SAVE, dependence);
  // }

  /**
   * Metodo para actualizar una dependencia
   * @param dependence dependencia a actualizar
   * @returns
   */
  // public update(dependence: Dependence) {
  //   return this.http.post<Boolean>(UrlPaths.DEPENDENCIA_UPDATE, dependence);
  // }

  /**
   * Metodo para editar y guardar una nueva dependencia
   * @param dependence la dependencia a guardar
   * @returns
   */
  public save(dependence: DependenceSave) {
    return this.http.post<DependenceSave>(UrlPaths.DEPENDENCIA_SAVE, dependence);
  }

  /**
   * Metodo para actualizar una dependencia
   * @param dependence dependencia a actualizar
   * @returns
   */
  public update(dependence: DependenceUpdate) {
    return this.http.post<TimeResponseDTO>(UrlPaths.DEPENDENCIA_UPDATE, dependence);
  }

  /**
   * Metodo para eliminar una depenedencia
   * @param dependece dependencia a eliminar
   * @returns
   */
  public deleteDependence(dependece: Dependence) {
    return this.http.post<Dependence>(UrlPaths.DEPENDENCIA_DELETE, dependece);
  }

  /**
   * Metodo personalizado para obtener dependencia por id con campos especificos
   * @returns
   */
  public getByDependenceView(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<DependenceView>(UrlPaths.DEPENDENCIA_VIEW, options);
  }

  /**
   * Metodo para obtener las dependencias de las cuales un usuario es jefe
   * @returns
   */
  public getJefeDependencia(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<JefeDependencia[]>(UrlPaths.DEPENDENCIA_CONSULT_JEFE, options);
  }
}
