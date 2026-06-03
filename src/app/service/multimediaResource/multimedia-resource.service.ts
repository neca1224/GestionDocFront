import { RecursoRequest } from './../../application/dto/multimediaResourceDTO/RecursoRequest';
import { MultimediaResource } from './../../models/multimediaResource/multimediaResource';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { RecursoDownloadResponse } from 'src/app/application/dto/multimediaResourceDTO/RecursoDownloadResponse';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root',
})
export class MultimediaResourceService {
  constructor(private http: HttpClient) {}

  public getAll() {
    return this.http.get<MultimediaResource[]>(
      UrlPaths.API_RECURSO_MULTIMEDIA_CONSULT
    );
  }

  public getById(id: number) {
    const options = {
      params: new HttpParams().set('id', id),
    };
    return this.http.get<MultimediaResource>(
      UrlPaths.API_RECURSO_MULTIMEDIA_SEARCH_ID,
      options
    );
  }

  public download(id: number) {
    const options = {
      params: new HttpParams().set('id', id),
    };
    return this.http.get<RecursoDownloadResponse>(
      UrlPaths.API_RECURSO_MULTIMEDIA_DOWNLOAD,
      options
    );
  }

  public save(formData: FormData) {
    return this.http.post<Boolean>(
      UrlPaths.API_RECURSO_MULTIMEDIA_SAVE,
      formData
    );
  }

  public update(formData: FormData) {
    return this.http.post<Boolean>(
      UrlPaths.API_RECURSO_MULTIMEDIA_UPDATE,
      formData
    );
  }

  public delete(multimediaResource: MultimediaResource) {
    return this.http.post<Boolean>(
      UrlPaths.API_RECURSO_MULTIMEDIA_DELETE,
      multimediaResource
    );
  }
}
