import { Component, OnInit } from '@angular/core';
import { Process } from 'src/app/models/process/process.model';
import { Template } from 'src/app/models/template/template.model';
import { TemplateCategory } from 'src/app/models/templateCategory/template-category.model';
import { PlantillaService } from 'src/app/service/plantilla/plantilla.service';
import { PlantillaCategoriaService } from 'src/app/service/plantillaCategoria/plantilla-categoria.service';
import { ProcessService } from 'src/app/service/process/process.service';
import { PlantillaList } from '../../dto/administracionPlantillaDTO/PlantillaList';
import {
  MessageService,
  ConfirmationService,
  Message,
  ConfirmEventType,
} from 'primeng/api';
import { error } from 'console';

@Component({
  selector: 'app-plantilla',
  templateUrl: './plantilla.component.html',
  styleUrls: ['./plantilla.component.css'],
  providers: [MessageService, ConfirmationService],
})
export class PlantillaComponent implements OnInit {
  headerText: string = 'Plantillas Disponibles ( .docx ) :';

  plantillas: PlantillaList[] = [];
  categorias: TemplateCategory[] = [];
  procesos: Process[] = [];
  //spinner
  spinner: boolean = true;
  // variable para los mensajes de alerta
  msgs: Message[] = [];

  constructor(
    private plantillaService: PlantillaService,
    private categoriaService: PlantillaCategoriaService,
    private procesoService: ProcessService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
  ) { }

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.spinner = true;
    try {
      this.plantillaService.getListaPlantillas().subscribe((data) => {
        this.plantillas = data;
      });
      this.categoriaService.getAll().subscribe((data) => {
        this.categorias = data;
      });
      this.procesoService.getAll().subscribe((data) => {
        this.procesos = data;
      });
    } catch (ex) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail:
          'No se lograron obtener las plantillas del sistema',
      });
    } finally {
      this.spinner = false;
    }
  }

  download(template: Template) {
    this.spinner = true;
    this.plantillaService.download(template.id).subscribe((data) => {
      let base64String = data.dataType + "," + data.plantillaData;
      // comprobación de que base64String esté en el formato correcto
      if (base64String) {
        // Extraer el tipo MIME y la cadena Base64 real
        const [mimePart, base64Part] = base64String.split(',');
        const mimeType = mimePart.split(':')[1].split(';')[0];
        const byteCharacters = atob(base64Part);
        const byteNumbers = new Array(byteCharacters.length);

        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }

        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: mimeType });

        // Crear un enlace y hacer clic en él para descargar el archivo
        const link = document.createElement('a');
        link.href = window.URL.createObjectURL(blob);
        link.download = 'Formato.' + data.extension; // Nombre de la plantilla
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        this.spinner = false;
      } else {
        this.spinner = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail:
            'No se logro descargar la plantilla ya que está corrupta',
        });
      }
    }, error => {
      this.spinner = false;
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail:
          'No se logro descargar la plantilla',
      });
    });
  }
}
