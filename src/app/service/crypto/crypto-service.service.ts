import { Injectable } from '@angular/core';
import * as CryptoJS from 'crypto-js';

@Injectable({
  providedIn: 'root'
})
export class CryptoService {

  // Clave en Base64 (Debe coincidir con la del Backend)
  private readonly base64Key = 'q8fH+fy7U+UL9sV3kZWv5w==';
  private key = CryptoJS.enc.Base64.parse(this.base64Key);

  constructor() { }

  /**
   * Encripta un texto usando AES-CBC y añade el IV al inicio del resultado.
   */
  encrypt(text: string): string {
    try {
      // Generar IV aleatorio de 16 bytes
      const iv = CryptoJS.lib.WordArray.random(16);
      
      const encrypted = CryptoJS.AES.encrypt(text, this.key, {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
      });
    
      // Concatenamos IV + Ciphertext para poder desencriptar después
      const ivAndCipher = iv.concat(encrypted.ciphertext);
      return CryptoJS.enc.Base64.stringify(ivAndCipher);

    } catch (e) {
      console.error('[CryptoService] Error al encriptar datos:', e);
      return '';
    }
  }

  /**
   * Desencripta un texto en Base64 que contiene el IV al principio.
   */
  decrypt(encryptedBase64: string): string {
    try {
      const encryptedData = CryptoJS.enc.Base64.parse(encryptedBase64);
    
      // Extraemos el IV (primeros 16 bytes / 4 palabras de 32 bits)
      const iv = CryptoJS.lib.WordArray.create(
        encryptedData.words.slice(0, 4),
        16
      );
    
      // El resto es el mensaje cifrado
      const ciphertext = CryptoJS.lib.WordArray.create(
        encryptedData.words.slice(4),
        encryptedData.sigBytes - 16
      );
    
      const decrypted = CryptoJS.AES.decrypt(
        { ciphertext: ciphertext } as any,
        this.key,
        {
          iv: iv,
          mode: CryptoJS.mode.CBC,
          padding: CryptoJS.pad.Pkcs7
        }
      );
    
      return decrypted.toString(CryptoJS.enc.Utf8);

    } catch (e) {
      console.error('[CryptoService] Error crítico al desencriptar. Posible corrupción de datos o llave incorrecta:', e);
      // Relanzamos el error para que el AuthService sepa que falló la lectura
      throw e; 
    }
  }
}