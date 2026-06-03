import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UserPositionDTO } from 'src/app/application/dto/userPositionsDTO/user-positions-DTO';
import { Position } from 'src/app/models/position/position.model';
import { UserPosition } from 'src/app/models/userPosition/UserPosition.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class UserPositionService {

  constructor(private http:HttpClient) { }

  public getAllByUsuario(id: number){
    const options = {
      params: new HttpParams().set('id', id),
    };
    return this.http.get<Position[]>(UrlPaths.API_USUARIO_CARGO_CONSULT, options);
  }

  public getById(id: number) {
    const options = {
      params: new HttpParams().set('id', id),
    };
    return this.http.get<UserPosition>(UrlPaths.API_USUARIO_CARGO_SEARCH_ID, options);
  }
}
