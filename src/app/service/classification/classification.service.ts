import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ClassificationTypesDTO } from 'src/app/application/dto/classificationTypesDTO/classification-types-DTO';
import { Classification } from 'src/app/models/classification/classification.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class ClassificationService {

  constructor(
    private http: HttpClient
  ) { }

  /**
   * Metodo para obtener todas las clasificaciones
   * @returns
   */
  public getAll() {
    return this.http.get<Classification[]>(UrlPaths.API_CLASIFICACION_CONSULT);
  }

  /**
   * Metodo para buscar una clasificacion por su id
   * @param id de la clasificacion a buscar
   * @returns
   */
  public getById(id: number) {
    const options = { params: new HttpParams().set('id', id) };
    return this.http.get<Classification>(UrlPaths.API_CLASIFICACION_SEARCH_ID, options);
  }

  /**
   * Metodo para obtener un arreglo de las clasificaciones por tipo
   * @returns
   */
  public getByClassificationType() {
    return this.http.get<ClassificationTypesDTO[]>(UrlPaths.API_CLASIFICACION_CONSULT_BY_TYPE)
  }

  /**
   * Metodo para guardar una clasificacion nueva
   * @param classification objeto de la clasificacion
   * @returns
   */
  public save(classification: Classification) {
    return this.http.post<Classification>(UrlPaths.API_CLASIFICACION_SAVE, classification);
  }

  /**
   * Metodo para editar una clasificacion
   * @param classification objeto de la claficacion a editar
   * @returns
   */
  public update(classification: Classification) {
    return this.http.post<Boolean>(UrlPaths.API_CLASIFICACION_UPDATE, classification);
  }
}
