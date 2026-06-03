import { PlantillaRequest } from './../../application/dto/plantilla/PlantillaRequest';
import { Template } from './../../models/template/template.model';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PlantillaDelete } from 'src/app/application/dto/administracionPlantillaDTO/PlantillaDelete';
import { PlantillaList } from 'src/app/application/dto/administracionPlantillaDTO/PlantillaList';
import { PlantillaView } from 'src/app/application/dto/administracionPlantillaDTO/PlantillaView';
import { PlantillaDownloadResponse } from 'src/app/application/dto/plantilla/PlantillaDownloadResponse';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class PlantillaService {

  constructor(private http: HttpClient) { }

  public getAll() {
    return this.http.get<Template[]>(UrlPaths.PLANTILLA_CONSULT);
  }

  public getListaPlantillas() {
    return this.http.get<PlantillaList[]>(UrlPaths.PLANTILLA_LISTA_CONSULT);
  }

  public getById(id: number) {
    const options = {
      params: new HttpParams().set('id', id),
    };
    return this.http.get<Template>(UrlPaths.PLANTILLA_SEARCH_ID, options);
  }

  public download(id: number) {
    const options = {
      params: new HttpParams().set('id', id),
    };
    return this.http.get<PlantillaDownloadResponse>(UrlPaths.PLANTILLA_DOWNLOAD, options);
  }

  public save(plantillaRequest: PlantillaRequest) {
    return this.http.post<Boolean>(UrlPaths.PLANTILLA_SAVE, plantillaRequest);
  }

  public update(plantillaRequest: PlantillaRequest) {
    return this.http.post<Boolean>(UrlPaths.PLANTILLA_UPDATE, plantillaRequest);
  }

  public delete(template: PlantillaDelete) {
    return this.http.post<Boolean>(UrlPaths.PLANTILLA_DELETE, template);
  }

  public getByPlantillaView(id: number) {
    const options = {
      params: new HttpParams().set('id', id),
    };
    return this.http.get<PlantillaView>(UrlPaths.PLANTILLA_VIEW, options);
  }

}
