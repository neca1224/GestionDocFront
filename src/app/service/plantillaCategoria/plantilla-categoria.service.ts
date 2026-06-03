import { TemplateCategory } from './../../models/templateCategory/template-category.model';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class PlantillaCategoriaService {

  constructor(private http:HttpClient) { }

  public getAll(){
    return this.http.get<TemplateCategory[]>(UrlPaths.CATEGORIA_PLANTILLA_CONSULT);
  }

  public getById(id: number) {
    const options = {
      params: new HttpParams().set('id', id),
    };
    return this.http.get<TemplateCategory>(UrlPaths.CATEGORIA_PLANTILLA_SEARCH_ID, options);
  }

  public save(templateCategory: TemplateCategory){
    return this.http.post<TemplateCategory>(UrlPaths.CATEGORIA_PLANTILLA_SAVE, templateCategory);
  }

  public update(templateCategory: TemplateCategory){
    return this.http.post<Boolean>(UrlPaths.CATEGORIA_PLANTILLA_UPDATE, templateCategory);
  }
}
