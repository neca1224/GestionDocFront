import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DocumentoComponent } from './documento/documento.component';
import { RegistroComponent } from './registro.component';
import { TableModule } from 'primeng/table';
import { CoreModule } from '../../core/core.module';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import { TreeModule } from 'primeng/tree';
import { ButtonModule } from 'primeng/button';
import { FileUploadModule } from 'primeng/fileupload';
import { CalendarModule } from 'primeng/calendar';
import { SplitterModule } from 'primeng/splitter';
import { DividerModule } from 'primeng/divider';
import { ToastModule } from 'primeng/toast';
import { PanelModule } from 'primeng/panel';
import { DialogModule } from 'primeng/dialog';
import { MessagesModule } from 'primeng/messages';
import { MessageModule } from 'primeng/message';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { RadioButtonModule } from 'primeng/radiobutton';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { SelectButtonModule } from 'primeng/selectbutton';
import { BlockUIModule } from 'primeng/blockui';
import { PlantillaComponent } from './plantilla/plantilla.component';
import { DocumentoAdjuntoComponent } from './documento-adjunto/documento-adjunto.component';
import { HistorialComponent } from './historial/historial.component';
import { DocumentoFisicoComponent } from './documento-fisico/documento-fisico.component';
import { DocumentoExternoComponent } from './documento-externo/documento-externo.component';
import { DocumentoEntranteComponent } from './documento-entrante/documento-entrante.component';
import { InputNumberModule } from 'primeng/inputnumber';
import { DocumentoInternoManComponent } from './documento-interno-man/documento-interno-man.component';
import {AccordionModule} from 'primeng/accordion';
import { CardModule } from 'primeng/card';
import { NgxMaskModule } from 'ngx-mask';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { HistorialVisualizacionComponent } from './historial_visualizacion/historial-visualizacion.component';

@NgModule({
  declarations: [
    DocumentoComponent,
    RegistroComponent,
    PlantillaComponent,
    DocumentoAdjuntoComponent,
    HistorialComponent,
    HistorialVisualizacionComponent,
    DocumentoFisicoComponent,
    DocumentoExternoComponent,
    DocumentoEntranteComponent,
    DocumentoInternoManComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    CoreModule,
    DropdownModule,
    AutoCompleteModule,
    InputTextModule,
    InputNumberModule,
    ButtonModule,
    FileUploadModule,
    SplitterModule,
    DividerModule,
    ToastModule,
    PanelModule,
    DialogModule,
    CalendarModule,
    TreeModule,
    RadioButtonModule,
    MessagesModule,
    MessageModule,
    ConfirmDialogModule,
    InputTextareaModule,
    AccordionModule,
    CardModule,
    SelectButtonModule,
    BlockUIModule,
    NgxMaskModule.forRoot()
  ],
  exports: [PlantillaComponent, DocumentoAdjuntoComponent, HistorialComponent],
})
export class RegistroModule { }
