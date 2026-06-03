import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DocumentUserReview } from 'src/app/models/documentUserReview/documentUserReview.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class DocumentUserReviewService {

  constructor(private http: HttpClient) {}

  /**
   * Metodo para buscar los reviso de un documento
   * @param id del documento a buscar
   * @returns
   */
  public getByDocument(id: number) {
    const options = { params: new HttpParams().set('id', id) };
    return this.http.get<DocumentUserReview[]>(UrlPaths.DOCUMENTO_USUARIO_REVISO_CONSULT, options);
  }
}
