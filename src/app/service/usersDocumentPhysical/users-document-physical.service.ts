import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UsersDocumentPhysical } from 'src/app/models/usersDocumentPhysical/users-document-physical';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class UsersDocumentPhysicalService {

  constructor(
    private http: HttpClient
  ) { }

  /**
   * Metodo para guardar los usuarios que participaron en el documento
   * @param userParticipate
   * @returns
   */
  public save(userParticipate: UsersDocumentPhysical) {
    return this.http.post<UsersDocumentPhysical>(UrlPaths.API_USUARIOS_PARTICIPARON_SAVE, userParticipate);
  }

  /**
   * Metodo para buscar los usuarios que participaron en un documento
   * @param id id del documento
   * @returns
   */
  public getByDocument(id: number) {
    const options = {
      params: new HttpParams().set('id', id)
    };

    return this.http.get<UsersDocumentPhysical[]>(UrlPaths.API_USUARIOS_PARTICIPARON_SEARCH_DOCUMENT, options);
  }
}
