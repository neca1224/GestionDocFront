import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { MilitaryGrade } from 'src/app/models/militaryGrade/military-grade.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class MilitaryGradeService {

  constructor(
    private http: HttpClient
  ) { }

  /**
   * Metodo para obtener todos los grados
   * @returns
   */
  public getAll() {
    return this.http.get<MilitaryGrade[]>(UrlPaths.API_GRADO_CONSULT);
  }

  /**
   * Metodo para obtener todos los grados activos
   * @returns
   */
  public getAllActive() {
    return this.http.get<MilitaryGrade[]>(UrlPaths.API_GRADO_ACTIVE_CONSULT);
  }

  /**
   * Metodo para buscar un grado por su id
   * @param id de la grado a buscar
   * @returns
   */
  public getById(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<MilitaryGrade>(UrlPaths.API_GRADO_SEARCH_ID, options);
  }

  /**
   * Metodo para guardar un nuevo grado
   * @param militaryGrade objeto de un grado
   * @returns
   */
  public save(militaryGrade: MilitaryGrade) {
    return this.http.post<MilitaryGrade>(UrlPaths.API_GRADO_SAVE, militaryGrade);
  }

  /**
   * Metodo para editar un grado
   * @param militaryGrade objeto de un grado a editar
   * @returns
   */
  public update(militaryGrade: MilitaryGrade) {
    return this.http.post<Boolean>(UrlPaths.API_GRADO_UPDATE, militaryGrade);
  }

  /**
   * Metodo para eliminar un grado
   * @param id del grado a eliminar
   * @returns
   */
  public delete(id: number) {
    return this.http.post<Boolean>(UrlPaths.API_GRADO_DELETE, id);
  }
}
