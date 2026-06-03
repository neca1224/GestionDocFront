import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Rol } from 'src/app/models/rol/rol.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class RolService {

  constructor(
    private http: HttpClient
  ) { }

  /**
   * Metodo para obtener todos los roles
   * @returns
   */
  public getAll() {
    return this.http.get<Rol[]>(UrlPaths.API_ROL_CONSULT);
  }

  /**
   * Metodo para buscar un rol por su id
   * @param id del rol a buscar
   * @returns
   */
  public getById(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<Rol>(UrlPaths.API_ROL_SEARCH_ID, options);
  }

  /**
   * Metodo para guardar un rol nuevo
   * @param classification objeto del rol
   * @returns
   */
  public save(rol: Rol) {
    return this.http.post<Rol>(UrlPaths.API_ROL_SAVE, rol);
  }

  /**
   * Metodo para editar un rol
   * @param classification objeto del rol a editar
   * @returns
   */
  public update(rol: Rol) {
    return this.http.post<Boolean>(UrlPaths.API_ROL_UPDATE, rol);
  }
}
