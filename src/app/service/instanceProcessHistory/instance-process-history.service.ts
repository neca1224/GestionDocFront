import { HttpClient, HttpParams } from '@angular/common/http';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';
import { InstanceProcessHistory } from './../../models/instanceProcessHistory/instance-process-history.model';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class InstanceProcessHistoryService {

  constructor(
    private http: HttpClient
  ) { }


  /**
   * Metodo para buscar el historial de un documento con su id
   * @param id del documento a buscar
   * @returns
   */
  public getAllByDocument(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<InstanceProcessHistory[]>(UrlPaths.PROCESO_INSTANCIA_HISTORY_SEARCH_DOCUMENT, options);
  }
}
