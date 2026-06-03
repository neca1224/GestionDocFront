import { InstanceProcess } from 'src/app/models/instanceProcess/instance-process.model';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';
import { BusquedaAvanzada } from 'src/app/application/dto/documento/BusquedaAvanzada';
import { Observable } from 'rxjs';
import { DocumentosAsignados } from 'src/app/application/dto/instanceProcessDTO/DocumentosAsignados';

@Injectable({
  providedIn: 'root'
})
export class InstanceProcessService {

  constructor(
    private http: HttpClient
  ) { }


  /**
   * Metodo para buscar el proceso instancia con el id del documento
   * @param id del proceso instancia a buscar
   * @returns
   */
  public getByDocument(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<InstanceProcess>(UrlPaths.PROCESO_INSTANCIA_SEARCH_DOCUMENT, options);
  }

  public busquedaAvanzada(busquedaAvanzada: BusquedaAvanzada) {
    return this.http.post<InstanceProcess[]>(UrlPaths.PROCESO_INSTANCIA_BUSQUEDA_AVANZADA, busquedaAvanzada);
  }

  public getById(id: number): Observable<any> {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<InstanceProcess>(UrlPaths.PROCESO_INSTANCIA_SEARCH_ID, options);
  }

  public getDocumentosAsignados(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<DocumentosAsignados[]>(UrlPaths.PROCESO_INSTANCIA_SEARCH_ASIGNED, options);
  }
}
