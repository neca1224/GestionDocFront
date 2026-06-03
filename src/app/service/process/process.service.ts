import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ProcessList } from 'src/app/models/process/process-list';
import { Process } from 'src/app/models/process/process.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class ProcessService {

  constructor(private http:HttpClient) { }

  public getAll(){
    return this.http.get<Process[]>(UrlPaths.PROCESO_CONSULT);
  }

  public getNameProcess() {
    return this.http.get<ProcessList[]>(UrlPaths.PROCESO_CONSULT_LIST);
  }

  public getById(id: number) {
    const options = {
      params: new HttpParams().set('id', id),
    };
    return this.http.get(UrlPaths.PROCESO_SEARCH_ID, options);
  }
}
