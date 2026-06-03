import { HttpClient, HttpParams } from '@angular/common/http';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';
import { ExternalDestination } from './../../models/externalDestination/externalDestination';
import { Injectable } from '@angular/core';
import { ExternalDestinationList } from 'src/app/models/externalDestination/externalDestination-list.model';
import { ExternalDestinationView } from 'src/app/models/externalDestination/externalDestination-view.model';
import { ExternalDestinationSave } from 'src/app/models/externalDestination/externalDestination-save.model';
import { ExternalDestinationUpdate } from 'src/app/models/externalDestination/externalDestination-update.model';

@Injectable({
  providedIn: 'root'
})
export class ExternalDestinationService {

  constructor(
    private http: HttpClient
  ) { }

  /**
   * Metodo para obtener todos los destinos externos
   * @returns
   */
  public getAll() {
    return this.http.get<ExternalDestination[]>(UrlPaths.API_DESTINO_EXTERNO_CONSULT);
  }

  /**
   * Metodo para buscar un destino externo por su id
   * @param id del destino externo a buscar
   * @returns
   */
  public getById(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<ExternalDestination>(UrlPaths.API_DESTINO_EXTERNO_SEARCH_ID, options);
  }

  /**
   * Metodo para guardar un nuevo destino externo
   * @param externalDestination objeto de un destino externo
   * @returns
   */
  public save(externalDestination: ExternalDestinationSave) {
    return this.http.post<Boolean>(UrlPaths.API_DESTINO_EXTERNO_SAVE, externalDestination);
  }

  /**
   * Metodo para editar un destino externo
   * @param externalDestination objeto de un destino externo a editar
   * @returns
   */
  public update(externalDestination: ExternalDestinationUpdate) {
    return this.http.post<Boolean>(UrlPaths.API_DESTINO_EXTERNO_UPDATE, externalDestination);
  }

    /**
   * Metodo para obtener todos los destinos externos con campos especificos
   * @returns
   */
    public findAll() {
      return this.http.get<ExternalDestinationList[]>(UrlPaths.API_DESTINO_EXTERNO_FINDALL);
    }

  /**
   * Metodo para buscar un destino externo por su id con campos especificos
   * @param id del destino externo a buscar
   * @returns
   */
  public getByExternalDestinationView(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<ExternalDestinationView>(UrlPaths.API_DESTINO_EXTERNO_VIEW, options);
  }

  /**
   * Metodo para eliminar un destino externo
   * @param button objeto de un destino externo a eliminar
   * @returns
   */
  public delete(id: number) {
    return this.http.post<Boolean>(UrlPaths.API_DESTINO_EXTERNO_DELETE, id);
  }
}
