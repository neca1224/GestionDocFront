import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class StorageOrfeoService {

constructor(private http: HttpClient) { }

  public getFile(path: string, why: string, who: string, what: string): Observable<Blob> {

    return this.http.get(UrlPaths.STORAGE_ORFEO_SEARCH_FILE, {
      responseType: 'blob', params: new HttpParams()
        .set('path', path)
        .set('why', why)
        .set('who', who)
        .set('what', what)
    });
  }

}
