import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CaptchaService } from 'src/app/service/captcha/captcha.service';

@Component({
  selector: 'app-captcha',
  templateUrl: './captcha.component.html',
  styleUrls: ['./captcha.component.css']
})
export class CaptchaComponent implements AfterViewInit {

  @ViewChild('captchaCanvas', { static: true }) captchaCanvas!: ElementRef<HTMLCanvasElement>;

  // variables para el texto del captcha
  captchaText: string = '';
  userInput: string = '';

  // variables para validar el captcha
  isValid: boolean = true;
  isVerified: boolean = false;

  constructor(
    private captchaService: CaptchaService,
  ) { }

  ngAfterViewInit(): void {
    this.generateCaptcha();
  }

  /**
   * Metodo para generar un nuevo captcha
   */
  generateCaptcha(): void {
    this.captchaText = this.captchaService.generateCaptcha();
    this.renderCaptcha(this.captchaText);
  }

  /**
   * Metodo para cargar el captcha en pantalla
   * @param text del captcha
   */
  renderCaptcha(text: string): void {
    const canvas = this.captchaCanvas.nativeElement;
    const ctx = canvas.getContext('2d');

    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = '40px Arial';
      ctx.fillStyle = 'black';

      const textMetrics = ctx.measureText(text);
      const textWidth = textMetrics.width;
      const textHeight = 40;
      const x = (canvas.width - textWidth) / 2;
      const y = (canvas.height + textHeight) / 2 - 10;

      ctx.strokeText(text, x, y);
    }
  }

  /**
   * Metodo para validar el captcha
   * @param userInput texto ingresado por el usuario
   * @returns 
   */
  validateCaptcha(userInput: string): boolean {
    this.isValid = this.captchaService.validateCaptcha(userInput);
    if (this.isValid) {
      this.isVerified = true;
    }
    return this.isValid;
  }

}
