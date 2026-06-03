import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Department } from 'src/app/models/department/department.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {

  constructor(
    private http: HttpClient
  ) { }

  /**
   * Metodo para obtener todos los grados
   * @returns 
   */
  public getAll() {
    return this.http.get<Department[]>(UrlPaths.API_DEPARTAMENTO_CONSULT);
  }
  
}
