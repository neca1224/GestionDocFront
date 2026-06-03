import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { InstanceProcess } from 'src/app/models/instanceProcess/instance-process.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';
import { BandejasListData } from 'src/app/application/dto/bandejasDTO/bandejas-list-data';

@Injectable({
  providedIn: 'root'
})
/**
 * Servicio para las badejas de documentos.
 * @author jpossop
 * @version 1.0
 */
export class InboxService {

  constructor(
    private http: HttpClient,
  ) {
  }

  /**
   * Metodo para obtener los documentos de la bandeja de entrada del usuario en sesion.
   * @param id del usuario logeado.
   * @returns
   */
  public getInboxData(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<BandejasListData[]>(UrlPaths.API_BANDEJA_ENTRADA_LIST, options);
  }

  /**
   * Metodo para obtener los documentos de la bandeja de tramite del usuario en sesion.
   * @param id del usuario logeado.
   * @returns
   */
  public getProcessingTray(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<BandejasListData[]>(UrlPaths.API_BANDEJA_TRAMITE_LIST, options);
  }

  /**
   * Metodo para obtener los documentos de la bandeja de enviados del usuario en sesion.
   * @param id del usuario logeado.
   * @returns
   */
  public getOutboxData(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<BandejasListData[]>(UrlPaths.API_BANDEJA_ENVIADOS_LIST, options);
  }

  /**
   * Metodo para obtener los documentos de la bandeja de consulta del usuario en sesion.
   * @param id del usuario logeado.
   * @returns
   */
  public getQueryTray(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<InstanceProcess[]>(UrlPaths.API_BANDEJA_CONSULTA, options);
  }

  /**
 * Metodo para obtener la cantidad de documentos de la bandeja de entrada del usuario en sesion.
 * @param id del usuario logeado.
 * @returns
 */
  public getInboxDataCount(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<number>(UrlPaths.API_BANDEJA_ENTRADA_COUNT, options);
  }

  /**
* Metodo para obtener los documentos de la bandeja de tramite del usuario en sesion.
* @param id del usuario logeado.
* @returns
*/
  public getProcessingTrayCount(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<number>(UrlPaths.API_BANDEJA_TRAMITE_COUNT, options);
  }

  /**
   * Metodo para obtener los documentos de la bandeja de enviados del usuario en sesion.
   * @param id del usuario logeado.
   * @returns
   */
  public getOutboxDataCount(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<number>(UrlPaths.API_BANDEJA_ENVIADOS_COUNT, options);
  }

}
