import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class CacheService {

  constructor(
    private http: HttpClient
  ) { }

  /**
     * Metodo para eliminar el cache de la aplicacion
     * @returns
     */
  public delete() {
    return this.http.get<Boolean>(UrlPaths.API_CACHE_DELETE);
  }

}
