import { AdministracionButtonManagerComponent } from './administracion-button-manager/administracion-button-manager.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AutoCompleteModule } from 'primeng/autocomplete';
import { ChartModule } from 'primeng/chart';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from "primeng/inputtext";
import { DropdownModule } from 'primeng/dropdown';
import { InputNumberModule } from 'primeng/inputnumber';
import { PasswordModule } from 'primeng/password';
import { MessagesModule } from 'primeng/messages';
import { MessageModule } from 'primeng/message';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DialogModule } from 'primeng/dialog';
import { DividerModule } from 'primeng/divider';
import { CalendarModule } from 'primeng/calendar';
import { InputSwitchModule } from 'primeng/inputswitch';
import { RadioButtonModule } from 'primeng/radiobutton';
import { MultiSelectModule } from 'primeng/multiselect';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { TreeModule } from 'primeng/tree';

import { AdministracionPlantillasComponent } from './administracion-plantillas/administracion-plantillas.component';
import { AdministracionComponent } from './administracion.component';
import { AdministracionUsuariosComponent } from './administracion-usuarios/administracion-usuarios.component';
import { AdministracionDependenciasComponent } from './administracion-dependencias/administracion-dependencias.component';
import { CoreModule } from 'src/app/core/core.module';
import { AdministracionTrdComponent } from './administracion-trd/administracion-trd.component';
import { AdministracionDestinosExternosComponent } from './administracion-destinos-externos/administracion-destinos-externos.component';
import { AdministracionCargosComponent } from './administracion-cargos/administracion-cargos.component';
import { AdministracionDocumentacionComponent } from './administracion-documentacion/administracion-documentacion.component';
import { SelectButtonModule } from 'primeng/selectbutton';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { AdministracionGradosComponent } from './administracion-grados/administracion-grados.component';


@NgModule({
  declarations: [
    AdministracionComponent,
    AdministracionUsuariosComponent,
    AdministracionDependenciasComponent,
    AdministracionTrdComponent,
    AdministracionButtonManagerComponent,
    AdministracionPlantillasComponent,
    AdministracionDestinosExternosComponent,
    AdministracionCargosComponent,
    AdministracionGradosComponent,
    AdministracionDocumentacionComponent
  ],
  imports: [
    TreeModule,
    AutoCompleteModule,
    CommonModule,
    FormsModule,
    ChartModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    DropdownModule,
    InputNumberModule,
    PasswordModule,
    MessagesModule,
    MessageModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatInputModule,
    MatSelectModule,
    ToastModule,
    ConfirmDialogModule,
    DialogModule,
    DividerModule,
    FormsModule,
    CalendarModule,
    InputSwitchModule,
    DialogModule,
    RadioButtonModule,
    MultiSelectModule,
    CoreModule,
    SelectButtonModule,
    InputTextareaModule
  ],
})
export class AdministracionModule { }
