import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DocumentUserAproval } from 'src/app/models/documentUserApproval/documentUserAproval.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root',
})
export class DocumentUserAprovalService {

  constructor(private http: HttpClient) {}

  /**
   * Metodo para buscar los visto buenos de un documento
   * @param id del documento a buscar
   * @returns
   */
  public getByDocument(id: number) {
    const options = { params: new HttpParams().set('id', id) };
    return this.http.get<DocumentUserAproval[]>(UrlPaths.DOCUMENTO_USUARIO_VISTO_BUENO_CONSULT, options);
  }
}
