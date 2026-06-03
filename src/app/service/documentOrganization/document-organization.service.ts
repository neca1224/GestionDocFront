import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DocumentOrganizationCreate } from 'src/app/models/documentOrganization/document-organization-create.model';
import { DocumentOrganizationList } from 'src/app/models/documentOrganization/document-organization-list.model';
import { DocumentOrganization } from 'src/app/models/documentOrganization/document-organization.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class DocumentOrganizationService {

  constructor(
    private http: HttpClient
  ) { }

  /**
   * Metodo para buscar las organizaciones documentales por dependencia
   * @param id de la depencia
   * @returns
   */
  public getByDepId() {
    return this.http.get<DocumentOrganizationList[]>(UrlPaths.API_ORGANIZACION_DOCUMENTAL_SEARCH_ID);
  }

  /**
   * Metodo para buscar las organizaciones documentales por dependencia
   * @param id de la depencia
   * @returns
   */
  public getByDocumentSubSerie(docTrdId: number) {
    const options = { params: new HttpParams().set('id', docTrdId) };
    return this.http.get<DocumentOrganization[]>(UrlPaths.API_ORGANIZACION_DOCUMENTAL_SEARCH_BY_SUBSERIE, options);
  }

  /**
   * Metodo para guardar una nueva organizacion documental
   * @param documentOrganization 
   * @returns 
   */
  public save(documentOrganization: DocumentOrganizationCreate) {
    return this.http.post<DocumentOrganization>(UrlPaths.API_ORGANIZACION_DOCUMENTAL_SAVE, documentOrganization);
  }
}
