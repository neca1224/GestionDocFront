import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DocumentOrganizationClassification } from 'src/app/models/documentOrganizationClassification/document-organization-classification.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class DocumentOrganizationClassificationService {

  constructor(
    private http: HttpClient
  ) { }

  /**
   * Metodo para obtener todos las clasificaciones del organizacion documental
   * @returns 
   */
  public getAll() {
    return this.http.get<DocumentOrganizationClassification[]>(UrlPaths.API_CLASIFICACION_ORG_DOC_CONSULT);
  }

}
