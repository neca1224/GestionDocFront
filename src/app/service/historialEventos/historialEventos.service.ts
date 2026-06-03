import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { HistorialEventosDTO } from 'src/app/application/dto/historialEventosDTO/HistorialEventosDTO';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class HistorialEventosService {

  constructor(
    private http: HttpClient
  ) { }

  /**
     * Metodo para buscar el historial de eventos de un documento en ORFEO
     * @param radicado Radicado a buscar
     * @returns
     */
  public getByRadicado(radicado: number) {
    const options = { params: new HttpParams().set('radicado', radicado) };

    return this.http.get<HistorialEventosDTO[]>(UrlPaths.API_HISTORIAL_EVENTOS_CONSULT, options);
  }

}
