import { DocumentoAdjuntoRequest } from './../../application/dto/documentoAdjunto/DocumentoAdjuntoRequest';
import { AttachedDocument } from './../../models/attachedDocument/attachedDocument.model';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class AttachedDocumentService {

  constructor(
    private http: HttpClient
  ) { }

  /**
   * Metodo para obtener todos los documentos adjuntos de un documento
   * @returns
   */
  public getAll(id: number) {
    const options = { params: new HttpParams().set('id', id) };
    return this.http.get<AttachedDocument[]>(UrlPaths.DOCUMENTO_ADJUNTO_CONSULT, options);
  }

  /* */
  public download(id: number): Observable<Blob>{
    return this.http.get(UrlPaths.DOCUMENTO_ADJUNTO_DOWNLOAD, {responseType: 'blob', params: new HttpParams().set('id', id) });
  }

  /* */
  public save(formData: FormData){
    return this.http.post<AttachedDocument>(UrlPaths.DOCUMENTO_ADJUNTO_SAVE, formData);
  }

  /* */
  public delete(attachedDocument: AttachedDocument){
    return this.http.post<boolean>(UrlPaths.DOCUMENTO_ADJUNTO_DELETE, attachedDocument);
  }

}
