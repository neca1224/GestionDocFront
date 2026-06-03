import { HttpClient, HttpParams } from '@angular/common/http';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';
import { ExternalDestinationType } from './../../models/externalDestinationType/externalDestinationType';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ExternalDestinationTypeService {


  constructor(
    private http: HttpClient
  ) { }

  /**
   * Metodo para obtener todos los tipos de destinos externos
   * @returns
   */
  public getAll() {
    return this.http.get<ExternalDestinationType[]>(UrlPaths.API_TIPO_DESTINO_EXTERNO_CONSULT);
  }

  /**
   * Metodo para buscar un tipo de destino externo por su id
   * @param id del destino externo a buscar
   * @returns
   */
  public getById(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<ExternalDestinationType>(UrlPaths.API_TIPO_DESTINO_EXTERNO_SEARCH_ID, options);
  }

  /**
   * Metodo para guardar un nuevo tipo de destino externo
   * @param externalDestination objeto de un tipo de destino externo
   * @returns
   */
  public save(externalDestination: ExternalDestinationType[]) {
    return this.http.post<ExternalDestinationType>(UrlPaths.API_TIPO_DESTINO_EXTERNO_SAVE, externalDestination);
  }

  /**
   * Metodo para editar un tipo de destino externo
   * @param externalDestination objeto de un tipo de destino externo a editar
   * @returns
   */
  public update(externalDestination: ExternalDestinationType) {
    return this.http.post<Boolean>(UrlPaths.API_TIPO_DESTINO_EXTERNO_UPDATE, externalDestination);
  }
}
