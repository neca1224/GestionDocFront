import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DocumentOrganizationType } from 'src/app/models/documentaryOrganizationType/documentary-organization-type.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class DocumentOrganizationTypeService {

  constructor(
    private http: HttpClient
  ) { }

  /**
   * Metodo para obtener todos los tipos de organizacion documental
   * @returns 
   */
  public getAll() {
    return this.http.get<DocumentOrganizationType[]>(UrlPaths.API_TIPO_ORG_DOC_CONSULT);
  }
}
