import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BusquedaComponent } from './busqueda-sigde/busqueda.component';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CalendarModule } from 'primeng/calendar';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DialogModule } from 'primeng/dialog';
import { DividerModule } from 'primeng/divider';
import { DropdownModule } from 'primeng/dropdown';
import { FileUploadModule } from 'primeng/fileupload';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { MessageModule } from 'primeng/message';
import { MessagesModule } from 'primeng/messages';
import { PanelModule } from 'primeng/panel';
import { RadioButtonModule } from 'primeng/radiobutton';
import { SplitterModule } from 'primeng/splitter';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { TreeModule } from 'primeng/tree';
import { CoreModule } from 'src/app/core/core.module';
import { CardModule } from 'primeng/card';
import { BusquedaOrfeoComponent } from './busqueda-orfeo/busqueda-orfeo.component';
import { RegistroModule } from '../registro/registro.module';


@NgModule({
  declarations: [
    BusquedaComponent,
    BusquedaOrfeoComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    CoreModule,
    DropdownModule,
    InputTextModule,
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
    CardModule,
    RegistroModule
  ]
})
export class BusquedaModule { }
