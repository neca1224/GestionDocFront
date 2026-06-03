import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MegamenuActionsService {

  constructor() { }

  private infoUserSource = new Subject<void>();
  infoUser$ = this.infoUserSource.asObservable();

  callInfoUser() {
    this.infoUserSource.next(); // 👈 SOLO cuando alguien lo pide
  }
}
