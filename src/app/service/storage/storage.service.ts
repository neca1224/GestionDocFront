import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { StorageResponse } from 'src/app/application/dto/storage/StorageResponse';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  constructor(private http: HttpClient) { }

  public getFile(path: string, type: string, watermarkText: string, why: string, who: string, what: string, idDoc?: number): Observable<Blob> {
    let params = new HttpParams()
      .set('path', path)
      .set('type', type)
      .set('watermarkText', watermarkText)
      .set('why', why)
      .set('who', who)
      .set('what', what);

    if (idDoc != null) {
      params = params.set('idDoc', idDoc);
    }

    return this.http.get(UrlPaths.STORAGE_SEARCH_FILE, {
      responseType: 'blob', params
    });
  }

  public getImage(path: string, type: string, watermarkText: string, why: string, who: string, what: string) {
    const options = {
      params: new HttpParams()
      .set('path', path)
      .set('type', type)
      .set('watermarkText', watermarkText)
      .set('why', why)
      .set('who', who)
      .set('what', what),
    };
    return this.http.get<StorageResponse>(UrlPaths.STORAGE_SEARCH_IMAGE, options);
  }
}
