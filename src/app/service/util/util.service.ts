import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
/**
 * 
 */
export class UtilService {

  constructor() { }

  /**
   * 
   * @param str 
   * @returns 
   */
  public encodeString(str: string): string {
    return window.btoa(unescape(encodeURIComponent(str)));
  }

  /**
   * 
   * @param encodeStr 
   * @returns 
   */
  public decodeString(encodeStr: string): string {
    let result: string = decodeURIComponent(escape(window.atob(encodeStr)));
    return result;
  }
}
