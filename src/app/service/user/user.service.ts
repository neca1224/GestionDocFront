import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from 'src/app/models/user/user.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';
import { UserUpdatePasswordDTO } from 'src/app/application/dto/user/user-update-password-request-dto';
import { UsuariosList } from 'src/app/application/dto/administracionUsuariosDTO/UsuariosList';
import { UsuarioRequest } from 'src/app/application/dto/administracionUsuariosDTO/UsuarioRequest';
import { UsuariosViewModel } from 'src/app/application/dto/administracionUsuariosDTO/UsuariosViewModel';
import { UserByDependenceDTO } from 'src/app/application/dto/userByDependenceDTO/userByDependenceDTO';
import { TimeResponseDTO } from 'src/app/application/dto/timeDTO/TimeResponseDTO';

@Injectable({
  providedIn: 'root',
})
export class UserService {

  constructor(private http: HttpClient) {
  }

  /**
   * Metodo para obtener todos los usuarios
   * @returns
   */
  public getAllUsers() {
    return this.http.get<UsuariosList[]>(UrlPaths.API_USUARIO_CONSULT);
  }

  /**
   * Metodo para obtener todos los usuarios
   * @returns
   */
  public getAll() {
    return this.http.get<User[]>(UrlPaths.API_USUARIO_CONSULT);
  }

  /**
   * Metodo para obtener todos los usuarios activos
   * @returns
   */
  public getAllActiveUsers() {
    return this.http.get<User[]>(UrlPaths.API_USUARIO_CONSULT_ACTIVE);
  }

  /**
   * Metodo para buscar un usuario por su id
   * @param id del usuario a buscar
   * @returns
   */
  public getUserById(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<User>(UrlPaths.API_USUARIO_SEARCH_ID, options);
  }

  /**
   * Metodo para buscar los usuarios de una dependencia
   * @param id del usuario a buscar
   * @returns
   */
  public getAllByDependence(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<UserByDependenceDTO[]>(UrlPaths.API_USUARIO_CONSULT_DEPENDENCE, options);
  }

  /**
   * Metodo para guardar un usuario nuevo
   * @param user objeto del usuario
   * @returns
   */
  public saveUser(user: UsuarioRequest) {
    return this.http.post<TimeResponseDTO>(UrlPaths.API_USUARIO_SAVE, user);
  }

  /**
   * Metodo para editar la informacion del usuario
   * @param user objeto del usuario editado
   * @returns
   */
  public updateUser(user: UsuarioRequest) {
    return this.http.post<TimeResponseDTO>(UrlPaths.API_USUARIO_UPDATE, user);
  }

  /**
   * Metodo para editar la firma del usuario
   * @param user objeto del usuario editado
   * @returns
   */
  public updateUserSignature(signature:string) {
    return this.http.post<boolean>(UrlPaths.API_USUARIO_UPDATE_SIGNATURE, signature);
  }

  /**
   * Metodo para eliminar un usuario
   * @param user objeto del usuario a eliminar
   * @returns
   */
  public deleteUser(user: User) {
    return this.http.post<User>(UrlPaths.API_USUARIO_DELETE, user);
  }

  /**
   * Metodo para actualizar la contraseña de un usuario
   * @param userUpdatePasswordDto Informacion del usuario para actualizar contraseña
   * @returns
   */
  public updatePassword(userUpdatePasswordDto: UserUpdatePasswordDTO) {
    return this.http.post<Boolean>(UrlPaths.API_USUARIO_UPDATE_PASSWORD, userUpdatePasswordDto);
  }

  /**
   * Metodo para obtener informacion de usuario a obtener
   * @returns
   */
  public getUserByIdMV(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<UsuariosViewModel>(UrlPaths.API_USUARIO_CONSULT_VM, options);
  }

    /**
   * Metodo para obtener todos los usuarios activos con campos especificos
   * @returns
   */
    public getAllActiveUsersList() {
      return this.http.get<UsuariosList[]>(UrlPaths.API_USUARIO_CONSULT_ACTIVE_LIST);
    }

}
