import { DocumentacionModule } from './documentacion/documentacion/documentacion.module';
//#region Modules
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTreeModule } from '@angular/material/tree';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { NgxFileDropModule } from 'ngx-file-drop';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { TableModule } from 'primeng/table';
import { MessagesModule } from 'primeng/messages';
import { MessageModule } from 'primeng/message';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { SplitterModule } from 'primeng/splitter';
import { ChipsModule } from 'primeng/chips';

import { DividerModule } from 'primeng/divider';
import { PanelModule } from 'primeng/panel';
import { DialogModule } from 'primeng/dialog';
import { CalendarModule } from 'primeng/calendar';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';

//#endregion Modules
import { CoreModule } from 'src/app/core/core.module';
import { DatePipe } from '@angular/common';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';
import { NgSelectModule } from '@ng-select/ng-select';

import { JwtInterceptorService } from '../service/jwt/jwt-interceptor.service';

import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';

import { RegistroModule } from './registro/registro.module';
import { AdministracionModule } from './administracion/administracion.module';
import { BandejaModule } from './bandejas/bandeja.module';
import { CaptchaComponent } from './captcha/captcha.component';
import { BusquedaModule } from './busqueda/busqueda.module';
import { ChartModule } from 'primeng/chart';
import { EstadisticasComponent } from './estadisticas/estadisticas.component';
import { InputNumberModule } from 'primeng/inputnumber';
import { OrganizacionDocumentalModule } from './organizacionDocumental/organizacionDocumental.module';
import { ComunicacionesOficialesComponent } from './comunicaciones-oficiales/comunicaciones-oficiales.component';

@NgModule({
  declarations: [
    LoginComponent,
    HomeComponent,
    CaptchaComponent,
    EstadisticasComponent,
    ComunicacionesOficialesComponent,
  ],
  imports: [
    BandejaModule,
    RegistroModule,
    AdministracionModule,
    OrganizacionDocumentalModule,
    DocumentacionModule,
    CommonModule,
    RouterModule,
    CoreModule,
    FormsModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatSelectModule,
    FormsModule,
    ReactiveFormsModule,
    MatTreeModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatInputModule,
    NgbModule,
    NgxFileDropModule,
    NgxSkeletonLoaderModule,
    MatProgressSpinnerModule,
    NgxSkeletonLoaderModule,
    NgSelectModule,
    DropdownModule,
    PasswordModule,
    ButtonModule,
    InputTextModule,
    InputNumberModule,
    TableModule,
    MessagesModule,
    MessageModule,
    SplitterModule,
    DividerModule,
    PanelModule,
    DialogModule,
    CalendarModule,
    ConfirmDialogModule,
    ToastModule,
    BusquedaModule,
    ChartModule,
    ChipsModule
  ],
  exports: [
    MatProgressSpinnerModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    CoreModule,
    MatFormFieldModule,
    MatSelectModule,
    CommonModule,
    FormsModule,
    MatTreeModule,
    MatIconModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatInputModule,
    NgbModule,
    NgxFileDropModule,
    NgxSkeletonLoaderModule,
    TableModule,
    ToastModule
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptorService, multi: true },
    DatePipe,
  ]
})
export class ApplicationModule { }
