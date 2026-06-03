import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Municipality } from 'src/app/models/municipality/municipality.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class MunicipalityService {

  constructor(
    private http: HttpClient
  ) { }

  /**
   * Metodo para obtener todos los municipios
   * @returns
   */
  public getAll() {
    return this.http.get<Municipality[]>(UrlPaths.API_MUNICIPIO_CONSULT);
  }

  /**
   * Metodo para buscar los municipios de un departamento por su id
   * @param id del departamento
   * @returns
   */
  public getById(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<Municipality[]>(UrlPaths.API_MUNICIPIO_SEARCH_ID, options);
  }
}
