import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { OfficialCommunicationsDTO } from 'src/app/application/dto/communicationsOfcDTO/official-communications-dto';
import { OfficialCommunications } from 'src/app/models/officialCommunications/official-communications';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class OfficialCommunicationsService {

  constructor(
    private http: HttpClient
  ) { }

  /**
   * Metodo para obtener la informacion de los radicados
   * @returns
   */
  public getCommunications(docRad: string) {
    const options = { params: new HttpParams().set('docRad', docRad) };

    return this.http.get<OfficialCommunications[]>(UrlPaths.API_COMUNICACIONES_OFICIALES_SEARCH, options);
  }

  /**
   * Metodo para descargar las comunicaciones oficiales
   * @param listCommunications 
   * @returns 
   */
  public exportCommunications(listCommunications: OfficialCommunicationsDTO) {
    return this.http.post(UrlPaths.API_COMUNICACIONES_OFICIALES_EXPORT, listCommunications, {
      responseType: 'blob'
    });
  }
}
