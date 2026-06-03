import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DocOrgDocListData } from 'src/app/application/dto/docsOrgDoc/docs-org-doc-list-data';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class DocsOrgDocService {

  constructor(private http: HttpClient) { }

  /**
   * Servicio para obtener los documentos de un expediente
   * @param id 
   * @returns 
   */
  public getDocsByExp(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<DocOrgDocListData[]>(UrlPaths.API_DOCS_ORGANIZACION_DOCUMENTAL_SEARCH_BY_ID, options);
  }
}
