import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ObservacionSaveDto } from 'src/app/application/dto/observacionesDocDTO/observacion-save-dto';
import { ObservacionesListDataDTO } from 'src/app/application/dto/observacionesDocDTO/observaciones-list-data-dto';
import { DocumentObservations } from 'src/app/models/documentObservations/documentObservations.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class DocumentObservationsService {

  constructor(
    private http: HttpClient,
  ) { }

  /**
   * Metodo para guardar la observacion del documento
   * @param dependence observacion a guardar
   * @returns
   */
  public save(documentObservations: ObservacionSaveDto) {
    return this.http.post<Boolean>(UrlPaths.API_DOCUMENTO_OBSERVACIONES_SAVE, documentObservations);
  }

  /**
   * Metodo para listar todas las observaciones realizadas a un documento
   * @param idDoc id del documento a buscar
   * @returns
   */
  public getByDocument(idDoc: number) {
    const options = { params: new HttpParams().set('idDoc', idDoc) };
    return this.http.get<ObservacionesListDataDTO[]>(UrlPaths.API_DOCUMENTO_OBSERVACIONES_CONSULT, options);
  }
}
