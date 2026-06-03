import { Component, ChangeDetectorRef, Input, Output, EventEmitter } from '@angular/core'
import { removeBackground, Config } from '@imgly/background-removal';
import { MessageService, ConfirmationService, Message } from 'primeng/api';
import { UserService } from 'src/app/service/user/user.service';


@Component({
  selector: 'app-cropper-js',
  templateUrl: './cropper-js.component.html',
  styleUrls: ['./cropper-js.component.css'],
  providers: [MessageService, ConfirmationService],
})
export class CropperJsComponent {
  imageUrl: string | null = null;
  @Output() close = new EventEmitter<void>(); // Cerrar el componente

  config: Config = {
    publicPath: window.location.origin + '/sigde/assets/background-removal/', // Ruta local donde están los modelos
    debug: true,
  };

  // variable para los mensajes de alerta
  msgs: Message[] = [];

  //spinner
  spinner: boolean = false;

  constructor(
    private cdr: ChangeDetectorRef,
    private userService: UserService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
  ) { }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) {
      console.warn('No se seleccionó ningún archivo.');
      return;
    }

    const file = input.files[0];

    if (!file.type.startsWith('image/')) {
      console.error('El archivo seleccionado no es una imagen.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      this.imageUrl = reader.result as string;

      // Forzar que Angular detecte el cambio antes de que Cropper cargue
      this.cdr.detectChanges();
    };
    reader.onerror = () => {
      console.error('Error leyendo el archivo.');
    };

    reader.readAsDataURL(file);
  }

  async save() {
    this.spinner = true;
    const base64Image = await this.image();

    if (!base64Image) {
      this.spinner = false;
      this.messageService.add({
        severity: 'error',
        summary: 'Error interno',
        detail: 'No se pudo procesar la imagen de la firma.',
      });
      return;
    }

    // ==========================================
    // INICIO DE CÓDIGO DE PRUEBA (DESCARGA LOCAL)
    // ==========================================
    //const link = document.createElement('a');
    // Reconstruimos el Data URI para que el navegador lo entienda
    //link.href = 'data:image/png;base64,' + base64Image;
    //link.download = 'prueba_firma_300x80.png'; // El nombre con el que se descargará
    //link.click();
    //link.remove(); // Limpiamos el elemento del DOM
    // ==========================================
    // FIN DE CÓDIGO DE PRUEBA
    // ==========================================

    this.userService.updateUserSignature(base64Image).subscribe({
      next: (data) => {
        this.spinner = false;

        if (data) {
          this.messageService.add({
            severity: 'success',
            summary: 'Correcto',
            detail: 'Firma Guardada Con Exito',
          });
          this.imageUrl = null;
          this.closeComponent();
        } else {
          this.messageService.add({
            severity: 'error',
            summary: 'No Se Logro Guardar La Firma',
            detail: 'Si El Error Persiste Contacte A Un Administrador',
          });
        }
      },
      error: (err) => {
        this.spinner = false;
        console.error('Error HTTP al guardar la firma:', err);

        this.messageService.add({
          severity: 'error',
          summary: 'Error de Comunicación',
          detail: 'No se pudo conectar con el servidor. Intente de nuevo más tarde.',
        });
      }
    });
  }

  async image(): Promise<string | null> {
    const selectionEl = document.getElementById('cropperSelection') as any;

    if (!selectionEl || typeof selectionEl.$toCanvas !== 'function') {
      console.error('No se encontró <cropper-selection>.');
      return null;
    }

    try {
      // 1. CAPTURA INICIAL (FUENTE)
      // Obtenemos la imagen en 500x350 para tener buena resolución base antes de quitar el fondo
      const canvasSource: HTMLCanvasElement = await selectionEl.$toCanvas({
        width: 500,
        height: 350,
        beforeDraw(ctx: any) { ctx.imageSmoothingQuality = 'high'; }
      });

      return new Promise((resolve, reject) => {
        canvasSource.toBlob(async (sourceBlob) => {
          if (!sourceBlob) {
            reject('Error al crear blob inicial');
            return;
          }

          try {
            // 2. QUITAR FONDO
            const blobSinFondo = await removeBackground(sourceBlob, this.config);

            // 3. REDIMENSIONADO FINAL (300x150)
            const imageBitmap = await createImageBitmap(blobSinFondo);

            // Creamos el canvas con el TAMAÑO FINAL DESEADO (300x80)
            const finalCanvas = document.createElement('canvas');
            finalCanvas.width = 300;
            finalCanvas.height = 80;

            const ctx = finalCanvas.getContext('2d');
            if (!ctx) {
              reject('Error de contexto 2D');
              return;
            }

            // Limpiar el canvas para asegurar que el fondo sea transparente
            ctx.clearRect(0, 0, 300, 80);

            // Configurar calidad para que al reducir de tamaño se vea bien
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';

            // --- AQUÍ OCURRE LA MAGIA ---
            // Interpretación:
            // Origen: (0,0) hasta el ancho y alto TOTAL de la imagen que recibimos (imageBitmap.width/height)
            // Destino: (0,0) hasta 300 de ancho y 80 de alto (forzamos el tamaño)
            ctx.drawImage(
              imageBitmap,
              0, 0, imageBitmap.width, imageBitmap.height, // Qué tomamos (TODO)
              0, 0, 300, 80                               // Dónde lo ponemos (EN 300x80)
            );

            // 4. EXPORTAR A PNG (Transparente)
            const base64Final = finalCanvas.toDataURL('image/png');

            imageBitmap.close(); // Liberamos memoria

            const base64Limpio = base64Final.replace(/^data:image\/png;base64,/, '');
            resolve(base64Limpio);

          } catch (error) {
            reject(error);
          }
        }, 'image/png');
      });

    } catch (err) {
      console.error('Error general:', err);
      return null;
    }
  }

  closeComponent() {
    this.close.emit();  // Emite el evento para cerrar el componente
  }

}
