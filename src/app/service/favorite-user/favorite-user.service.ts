import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TimeResponseDTO } from 'src/app/application/dto/timeDTO/TimeResponseDTO';
import { UserByDependenceDTO } from 'src/app/application/dto/userByDependenceDTO/userByDependenceDTO';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class FavoriteUserService {

constructor(
    private http: HttpClient
  ) { }

  /**
  * Metodo para buscar los usuarios favoritos del usuario logueado
  */
  public getAll() {
    return this.http.get<UserByDependenceDTO[]>(UrlPaths.API_USUARIO_FAVORITO_CONSULT);
  }

  /**
  * Metodo para guardar un usuario como favorito
  * @param favoritoId Id del usuario a agregar como favorito
  */
  public save(favoritoId: number) {
    const options = { params: new HttpParams().set('id', favoritoId) };
    return this.http.post<TimeResponseDTO>(UrlPaths.API_USUARIO_FAVORITO_SAVE+"?id="+favoritoId, options);
  }

  /**
  * Metodo para eliminar un usuario favorito
  * @param favoritoId Id del usuario a eliminar
  */
  public delete(favoritoId: number) {
    const options = { params: new HttpParams().set('id', favoritoId) };
    return this.http.post<TimeResponseDTO>(UrlPaths.API_USUARIO_FAVORITO_DELETE+"?id="+favoritoId, options);
  }

}
