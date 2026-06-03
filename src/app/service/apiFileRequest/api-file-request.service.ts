import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiFileRequest } from 'src/app/models/apiFileRequest/apiFileRequest';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root',
})
export class ApiFileRequestService {
  constructor(private http: HttpClient) {}

  /**
   * Metodo para buscar el historial de descargas o visualizaciones de un documento con su id
   * @param id del documento a buscar
   * @returns
   */
  public getAllByDocument(id: number) {
    const options = { params: new HttpParams().set('id', id) };

    return this.http.get<ApiFileRequest[]>(
      UrlPaths.API_FILE_REQUEST_SEARCH_DOCUMENT,
      options,
    );
  }
}
