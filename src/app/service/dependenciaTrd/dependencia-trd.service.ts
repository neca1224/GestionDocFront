import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TreeNode } from 'primeng/api';
import { DependenceTrd } from 'src/app/models/dependenceTrd/dependenceTrd.model';
import { Trd } from 'src/app/models/trd/trd.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class DependenciaTrdService {

  constructor(private http: HttpClient) { }

  /**
   * Metodo para obtener todas las trd de la dependencia en formato arbol
   * @param id de las dependencia
   * @returns
   */
  public getAllByDependence(id: number) {
    const options = {
      params: new HttpParams().set('id', id),
    };
    return this.http.get<TreeNode[]>(UrlPaths.API_DEPENDENCIA_TRD_CONSULT, options);
  }

   /**
   * Metodo para obtener todas las trd de la dependencia como lista
   * @param id de las dependencia
   * @returns
   */
   public selectedAllByDependence(id: number) {
    const options = {
      params: new HttpParams().set('id', id),
    };
    return this.http.get<TreeNode[]>(UrlPaths.API_DEPENDENCIA_TRD_CONSULT_SELECTED, options);
  }

  /**
   * Metodo para guardar las trd de una dependencia
   * @param dependenceTrd
   * @returns
   */
  public save(dependencia: number, dependenceTrd: DependenceTrd[], selectedAll: boolean) {
    const options = {
      params: new HttpParams().set('dependencia', dependencia).set('selectedAll',selectedAll),
    };
    return this.http.post<boolean>(UrlPaths.API_DEPENDENCIA_TRD_SAVE, dependenceTrd, options);
  }
}
