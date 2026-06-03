import { Button } from './../../models/button/button.model';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ButtonList } from 'src/app/models/button/button-list.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class ButtonService {

  constructor(
    private http: HttpClient
  ) { }

  /**
   * Metodo para obtener todos los botones
   * @returns
   */
  public getAll() {
    return this.http.get<ButtonList[]>(UrlPaths.BUTTON_CONSULT);
  }

  /**
   * Metodo para buscar un boton por su id
   * @param id del boton a buscar
   * @returns
   */
  public getById(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<Button>(UrlPaths.BUTTON_SEARCH_ID, options);
  }

  /**
   * Metodo para guardar un nuevo boton
   * @param button objeto de un boton
   * @returns
   */
  public save(button: Button) {
    return this.http.post<Button>(UrlPaths.BUTTON_SAVE, button);
  }

  /**
   * Metodo para editar un boton
   * @param button objeto de un boton a editar
   * @returns
   */
  public update(button: Button) {
    return this.http.post<Boolean>(UrlPaths.BUTTON_UPDATE, button);
  }

  /**
   * Metodo para eliminar un boton
   * @param button objeto de un boton a eliminar
   * @returns
   */
  public delete(button: Button) {
    return this.http.post<Boolean>(UrlPaths.BUTTON_DELETE, button);
  }
}
