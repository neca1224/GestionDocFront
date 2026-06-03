import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PositionList } from 'src/app/models/position/position-list.model';
import { PositionSave } from 'src/app/models/position/position-save.model';
import { PositionUpdate } from 'src/app/models/position/position-update.model';
import { PositionView } from 'src/app/models/position/position-view.model';
import { Position } from 'src/app/models/position/position.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class PositionService {

  constructor(
    private http: HttpClient
  ) { }

  /**
   * Metodo para obtener todos los cargos
   * @returns
   */
  public getAll() {
    return this.http.get<Position[]>(UrlPaths.API_CARGO_CONSULT);
  }

  /**
   * Metodo para buscar un cargo por su id
   * @param id del cargo a buscar
   * @returns
   */
  public getById(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<Position>(UrlPaths.API_CARGO_SEARCH_ID, options);
  }

  /**
   * Metodo para guardar un nuevo cargo
   * @param classification objeto de un grado
   * @returns
   */
  public save(positions: PositionSave) {
    return this.http.post<Boolean>(UrlPaths.API_CARGO_SAVE, positions);
  }

  /**
   * Metodo para editar un cargo
   * @param classification objeto de un cargo a editar
   * @returns
   */
  public update(position: PositionUpdate) {
    return this.http.post<Boolean>(UrlPaths.API_CARGO_UPDATE, position);
  }

  /**
   * Metodo para obtener todos los cargos con campos especificos
   * @returns
   */
  public findAll() {
    return this.http.get<PositionList[]>(UrlPaths.API_CARGO_FINDALL);
  }

  /**
   * Metodo personalizado para obtener cargos por id con campos especificos
   * @returns
   */
  public getByPositionView(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<PositionView>(UrlPaths.API_CARGO_VIEW, options);
  } 

  /**
   * Metodo personalizado para buscar por nombre de cargo
   * @returns
   */
  public findByNombre(nombre: string) {
    const options = { params: new HttpParams().set('nombre', nombre) };

    return this.http.get<Boolean>(UrlPaths.API_CARGO_FINDBY_NOMBRE, options);
  }

  /**
   * Metodo para eliminar un cargo
   * @param button objeto de un cargo a eliminar
   * @returns
   */
  public delete(id: number) {
    return this.http.post<Boolean>(UrlPaths.API_CARGO_DELETE, id);
  }
}
