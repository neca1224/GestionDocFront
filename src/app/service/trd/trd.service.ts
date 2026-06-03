import { Trd } from './../../models/trd/trd.model';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TrdEdit } from 'src/app/application/dto/administracionTrdDTO/TrdEdit';
import { TrdList } from 'src/app/application/dto/administracionTrdDTO/TrdList';
import { TrdSave } from 'src/app/application/dto/administracionTrdDTO/TrdSave';
import { TrdUpdateVersion } from 'src/app/application/dto/administracionTrdDTO/TrdUpdateVersion';
import { TrdTipoSerieList } from 'src/app/application/dto/organizacionDocDTO/TrdTipoSerieList';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class TrdService {

  constructor(private http: HttpClient) { }

  /**
   * Metodo para obtener las trd en arbol
   * @returns
   */
  public getTree() {
    return this.http.get<Trd[]>(UrlPaths.API_TRD_CONSULT_TREE);
  }

  /**
   * Metodo para obtener todas las trd activas
   * @returns
   */
  public getAll() {
    return this.http.get<TrdList[]>(UrlPaths.API_TRD_CONSULT);
  }

  /**
   * Metodo para buscar una trd por su id
   * @param id de la trd a buscar
   * @returns
   */
  public getById(id: number) {
    const options = {
      params: new HttpParams().set('id', id),
    };
    return this.http.get<Trd>(UrlPaths.API_TRD_SEARCH_ID, options);
  }

  /**
   * Metodo para editar y guardar una trd
   * @param serieId
   * @param trd
   * @returns
   */
  public save(serieId: number, trd: TrdSave) {
    const options = {
      params: new HttpParams().set('serieId', serieId)
    };

    if (serieId != null) {
      return this.http.post<Trd>(UrlPaths.API_TRD_SAVE, trd, options);
    } else {
      return this.http.post<Trd>(UrlPaths.API_TRD_SAVE, trd);
    }
  }

  /**
   * Metodo para actualizar una trd
   * @param trd trd para actualizar
   * @returns
   */
  public update(trdEdit: TrdEdit) {
    return this.http.post<Boolean>(UrlPaths.API_TRD_UPDATE, trdEdit);
  }

  /**
   * Metodo para eliminar una trd
   * @param trd trd a eliminar
   * @returns
   */
  public delete(trd: Trd) {
    return this.http.post<Trd>(UrlPaths.API_TRD_DELETE, trd);
  }

  /**
   * Metodo para buscar las trd de una clasificacion por su id
   * @param idCLa de la clasificacion a buscar
   * @returns
   */
  public getByClaId(idCla: number, idDep: number) {
    const options = {
      params: new HttpParams().set('idCla', idCla).set('idDep', idDep),
    };
    return this.http.get<TrdTipoSerieList[]>(UrlPaths.API_TRD_SEARCH_CLA_ID, options);
  }

  public getBySerie(idSerie: number) {
    const options = {
      params: new HttpParams().set('idSerie', idSerie),
    };
    return this.http.get<Trd[]>(UrlPaths.API_TRD_SEARCH_BY_SERIE, options);
  }

  /**
 * Metodo para obtener las trd en arbol desde base de datos
 * @returns
 */
  public getTreeList() {
    return this.http.get<Trd[]>(UrlPaths.API_TRD_CONSULT_TREE_LIST);
  }

  /**
 * Metodo para desactivar la version 1 de la trd
 * @returns
 */
  public disabledV1() {
    return this.http.get<Boolean>(UrlPaths.API_TRD_DISABLED_V1);
  }

  /**
   * Metodo para desactivar la version 2 de la trd
   * @returns
   */
  public disabledV2() {
    return this.http.get<Boolean>(UrlPaths.API_TRD_DISABLED_V2);
  }

}
