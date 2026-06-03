import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastModule } from 'primeng/toast';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { DialogModule } from 'primeng/dialog';
import { DividerModule } from 'primeng/divider';

import { OrganizacionDocumentalComponent } from './organizacion-documental.component';
import { FormsModule } from '@angular/forms';
import { CoreModule } from 'src/app/core/core.module';
import { InputTextareaModule } from 'primeng/inputtextarea';

@NgModule({
  declarations: [
    OrganizacionDocumentalComponent,
  ],
  imports: [
    CoreModule,
    CommonModule,
    ToastModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    DropdownModule,
    DialogModule,
    FormsModule,
    DividerModule,
    InputTextareaModule
  ]
})
export class OrganizacionDocumentalModule { }
