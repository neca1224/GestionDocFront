import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CaptchaService {

  // variable para el texto del captcha
  private captchaText: string = "";

  constructor() { }

  /**
   * Metodo para generar le texto del captcha
   * @returns 
   */
  generateCaptcha(): string {
    const chars = 'ABCDEFGHJKLMNOPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz0123456789';
    this.captchaText = '';

    for (let i = 0; i < 6; i++) {
      this.captchaText += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return this.captchaText;
  };

  /**
   * Metodo para validar el captcha
   * @param input texto del input
   * @returns 
   */
  validateCaptcha(input: string): boolean {
    return input === this.captchaText;
  }

}
