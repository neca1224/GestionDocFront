import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BusquedaAvanzadaOrfeoRequestDTO } from 'src/app/application/dto/radicadoDTO/BusquedaAvanzadaOrfeoRequestDTO';
import { BusquedaAvanzadaOrfeoResponseDTO } from 'src/app/application/dto/radicadoDTO/BusquedaAvanzadaOrfeoResponseDTO';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class RadicadoService {

  constructor(
    private http: HttpClient
  ) { }

  public busquedaAvanzada(busquedaAvanzada: BusquedaAvanzadaOrfeoRequestDTO) {
    return this.http.post<BusquedaAvanzadaOrfeoResponseDTO[]>(UrlPaths.API_RADICADO_BUSQUEDA_AVANZADA, busquedaAvanzada);
  }

}
