import { ProcessState } from './../../models/processState/process-state.model';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class ProcessStateService {

  constructor(private http:HttpClient) { }

  public getAll(){
    return this.http.get<ProcessState[]>(UrlPaths.PROCESO_ESTADO_CONSULT);
  }

  public getByProcess(id: number) {
    const options = {
      params: new HttpParams().set('id', id),
    };
    return this.http.get<ProcessState[]>(UrlPaths.PROCESO_ESTADO_SEARCH_PROCESS, options);
  }

  public getById(id: number) {
    const options = {
      params: new HttpParams().set('id', id),
    };
    return this.http.get<ProcessState>(UrlPaths.PROCESO_ESTADO_SEARCH_ID, options);
  }
}
