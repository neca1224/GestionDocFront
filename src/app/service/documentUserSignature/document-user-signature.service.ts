import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DocumentUserSignature } from 'src/app/models/documentUserSignature/documentUserSignature.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class DocumentUserSignatureService {

  constructor(private http: HttpClient) {}

  /**
   * Metodo para buscar la firma de un documento
   * @param id del documento a buscar
   * @returns
   */
  public getByDocument(id: number) {
    const options = { params: new HttpParams().set('id', id) };
    return this.http.get<DocumentUserSignature[]>(UrlPaths.DOCUMENTO_USUARIO_FIRMA_CONSULT, options);
  }
}
