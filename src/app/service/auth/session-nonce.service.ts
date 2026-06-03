import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SessionNonceService {
  private key = '_nonce';

  /**
   * Obtiene el Nonce actual de la pestaña.
   */
  get(): string | null {
    return sessionStorage.getItem(this.key);
  }

  /**
   * Asegura que exista un Nonce. Si no existe, genera uno nuevo criptográficamente seguro.
   */
  ensure(): string {
    let v = this.get();
    
    if (!v) {
      // Generamos 128 bits de aleatoriedad (4 enteros de 32 bits unidos)
      // Esto crea un ID único por pestaña imposible de adivinar
      v = Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
      sessionStorage.setItem(this.key, v);
      
      console.log('[NonceService] Nuevo identificador de pestaña (Nonce) generado:', v);
    } 
    
    return v;
  }

  /**
   * Limpia el Nonce. Se debe llamar al hacer Logout.
   */
  clear() {
    // console.log('[NonceService] Eliminando identificador de pestaña.');
    sessionStorage.removeItem(this.key);
  }
}