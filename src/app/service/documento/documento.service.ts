import { DocumentoResponse } from './../../application/dto/documento/DocumentoResponse';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DocumentoRequest } from 'src/app/application/dto/documento/DocumentoRequest';
import { Document } from 'src/app/models/document/document.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';
import { InstanceProcess } from 'src/app/models/instanceProcess/instance-process.model';

@Injectable({
  providedIn: 'root'
})
export class DocumentoService {

  constructor(private http:HttpClient) { }

  public save(formData: FormData){
    return this.http.post<DocumentoRequest>(UrlPaths.DOCUMENTO_SAVE, formData);
  }

  public update(formData: FormData){
    return this.http.post<DocumentoResponse>(UrlPaths.DOCUMENTO_UPDATE, formData);
  }

  public getById(id: number) {
    const options = { params: new HttpParams().set('id', id) };
    return this.http.get<Document>(UrlPaths.DOCUMENTO_SEARCH_ID, options);
  }

  public getProcesoInstanciaByDocumento(documentoId: number) {
    const options = { params: new HttpParams().set('id', documentoId) };
    return this.http.get<InstanceProcess>(UrlPaths.PROCESO_INSTANCIA_SEARCH_DOCUMENT, options);
  }

  public validatePreview(documento: Document){
    return this.http.post<boolean>(UrlPaths.DOCUMENTO_VALIDATE_PREVIEW, documento);
  }
}
