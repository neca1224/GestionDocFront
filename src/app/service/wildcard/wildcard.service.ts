import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Wildcard } from 'src/app/models/wildcard/Wildcard.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root'
})
export class WildcardService {

  constructor(
    private http: HttpClient
  ) { }

  public getAll() {
    return this.http.get<Wildcard[]>(UrlPaths.WILDCARD_CONSULT);
  }
}
