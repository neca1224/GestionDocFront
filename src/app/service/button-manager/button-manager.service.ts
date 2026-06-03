import { Button } from './../../models/button/button.model';
import { ButtonManager } from './../../models/button-manager/button-manager.model';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';
import { ButtonManagerList } from 'src/app/models/button-manager/button-manager-list.model';
import { ButtonManagerSave } from 'src/app/models/button-manager/button-manager-save.model';
import { ButtonManagerUpdate } from 'src/app/models/button-manager/button-manager-update.model';
import { ButtonManagerView } from 'src/app/models/button-manager/button-manager-view.model';

@Injectable({
  providedIn: 'root'
})
export class ButtonManagerService {

  constructor(
    private http: HttpClient
  ) { }

  /**
   * Metodo para obtener todos los botones
   * @returns
   */
  public getAll() {
    return this.http.get<ButtonManagerList[]>(UrlPaths.BUTTON_MANAGER_CONSULT);
  }

  /**
   * Metodo para buscar un boton por su id
   * @param id del boton a buscar
   * @returns
   */
  public getById(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<ButtonManager>(UrlPaths.BUTTON_MANAGER_SEARCH_ID, options);
  }

  /**
   * Metodo para buscar los botones asociados a un proceso estado por su id
   * @param id del proceso estado a buscar
   * @returns
   */
  public getByProcessState(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<Button[]>(UrlPaths.BUTTON_MANAGER_SEARCH_PROCESO_ESTADO, options);
  }

  /**
   * Metodo para guardar un nuevo boton
   * @param button objeto de un boton
   * @returns
   */
  public save(button: ButtonManagerSave) {
    return this.http.post<ButtonManagerSave>(UrlPaths.BUTTON_MANAGER_SAVE, button);
  }

  /**
   * Metodo para editar un boton
   * @param button objeto de un boton a editar
   * @returns
   */
  public update(button: ButtonManagerUpdate) {
    return this.http.post<Boolean>(UrlPaths.BUTTON_MANAGER_UPDATE, button);
  }

  /**
   * Metodo para eliminar un boton
   * @param button objeto de un boton a eliminar
   * @returns
   */
  public delete(button: ButtonManager) {
    return this.http.post<Boolean>(UrlPaths.BUTTON_MANAGER_DELETE, button);
  }

  /**
   * Metodo para buscar por el id principal de la tabla recuperando campos asociados
   * @param id 
   * @returns 
   */
  public getByButtonManagerView(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<ButtonManagerView>(UrlPaths.BUTTON_MANAGER_VIEW, options);
  }
}
