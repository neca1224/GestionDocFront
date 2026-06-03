import { DocumentacionComponent } from './application/documentacion/documentacion/documentacion.component';
import { AdministracionDocumentacionComponent } from './application/administracion/administracion-documentacion/administracion-documentacion.component';
import { AdministracionDestinosExternosComponent } from './application/administracion/administracion-destinos-externos/administracion-destinos-externos.component';
import { DocumentoExternoComponent } from './application/registro/documento-externo/documento-externo.component';
import { DocumentoAdjuntoComponent } from './application/registro/documento-adjunto/documento-adjunto.component';
import { AdministracionButtonManagerComponent } from './application/administracion/administracion-button-manager/administracion-button-manager.component';
import { PlantillaComponent } from './application/registro/plantilla/plantilla.component';
import { AdministracionPlantillasComponent } from './application/administracion/administracion-plantillas/administracion-plantillas.component';
import { TreeTrdComponent } from './core/tree-trd/tree-trd.component';
import { TreeDependenceComponent } from './core/tree-dependence/tree-dependence.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// Bandejas

// import module
import './application/bandejas/bandeja.module';

// Registro
import { RegistroComponent } from './application/registro/registro.component';
import { LoginComponent } from './application/login/login.component';
import { AuthGuardLoginService } from './service/auth/auth-guard-login.service';
import { AuthGuardService } from './service/auth/auth-guard.service';
import { HomeComponent } from './application/home/home.component';
import { DocumentoComponent } from './application/registro/documento/documento.component';
import { AdministracionComponent } from './application/administracion/administracion.component';
import { BandejasComponent } from './application/bandejas/bandejas.component';
import { AdministracionUsuariosComponent } from './application/administracion/administracion-usuarios/administracion-usuarios.component';
import { AdministracionDependenciasComponent } from './application/administracion/administracion-dependencias/administracion-dependencias.component';
import { AdministracionTrdComponent } from './application/administracion/administracion-trd/administracion-trd.component';
import { TreeDependenceUsersComponent } from './core/tree-dependence-users/tree-dependence-users.component';
import { DocumentoFisicoComponent } from './application/registro/documento-fisico/documento-fisico.component';
import { BusquedaComponent } from './application/busqueda/busqueda-sigde/busqueda.component'; 
import { DocumentoEntranteComponent } from './application/registro/documento-entrante/documento-entrante.component';
import { EstadisticasComponent } from './application/estadisticas/estadisticas.component';
import { DocumentoInternoManComponent } from './application/registro/documento-interno-man/documento-interno-man.component';
import { OrganizacionDocumentalComponent } from './application/organizacionDocumental/organizacion-documental.component';
import { AdministracionCargosComponent } from './application/administracion/administracion-cargos/administracion-cargos.component';
import { ComunicacionesOficialesComponent } from './application/comunicaciones-oficiales/comunicaciones-oficiales.component';
import { BusquedaOrfeoComponent } from './application/busqueda/busqueda-orfeo/busqueda-orfeo.component';
import { CropperJsComponent } from './core/cropper-js/cropper-js.component';
import { AdministracionGradosComponent } from './application/administracion/administracion-grados/administracion-grados.component';

const routes: Routes = [
  {
    path: '', redirectTo: '/private/home', pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [AuthGuardLoginService],
  },
  {
    path: 'private',
    canActivate: [AuthGuardService],
    children: [
      {
        path: 'home',
        component: HomeComponent,
      },
      {
        path: 'bandejas',
        component: BandejasComponent,
      },
      {
        path: 'registro',
        component: RegistroComponent
      },
      {
        path: 'documento',
        component: DocumentoComponent
      },
      {
        path: 'documento-externo',
        component: DocumentoExternoComponent
      },
      {
        path: 'documento-adjunto',
        component: DocumentoAdjuntoComponent
      },
      {
        path: 'documentos-fisicos',
        component: DocumentoFisicoComponent
      },
      {
        path: 'documento-entrada',
        component: DocumentoEntranteComponent
      },
      {
        path: 'documento-int-man',
        component: DocumentoInternoManComponent
      },
      {
        path: 'tree-dependence',
        component: TreeDependenceComponent
      },
      {
        path: 'tree-trd',
        component: TreeTrdComponent
      },
      {
        path: 'tree-dependence-users',
        component: TreeDependenceUsersComponent
      },
      {
        path: 'admin',
        component: AdministracionComponent
      },
      {
        path: 'admin/usuarios',
        component: AdministracionUsuariosComponent,
      },
      {
        path: 'admin/plantillas',
        component: AdministracionPlantillasComponent
      },
      {
        path: 'admin/dependencia',
        component: AdministracionDependenciasComponent,
      },
      {
        path: 'admin/button-manager',
        component: AdministracionButtonManagerComponent
      },
      {
        path: 'admin/destinos-externos',
        component: AdministracionDestinosExternosComponent
      },
      {
        path: 'admin/trd',
        component: AdministracionTrdComponent,
      },
      {
        path: 'admin/cargos',
        component: AdministracionCargosComponent,
      },
      {
        path: 'admin/grados',
        component: AdministracionGradosComponent,
      },
      {
        path: 'admin/documentacion',
        component: AdministracionDocumentacionComponent
      },
      {
        path: 'documento/plantillas',
        component: PlantillaComponent,
      },
      {
        path: 'busqueda/avanzada',
        component: BusquedaComponent,
      },
      {
        path: 'busqueda/avanzada/orfeo',
        component: BusquedaOrfeoComponent
      },
      {
        path: 'estadisticas',
        component: EstadisticasComponent
      },
      {
        path: 'organizacion-documental',
        component: OrganizacionDocumentalComponent
      },
      {
        path: 'comunicaciones-oficiales',
        component: ComunicacionesOficialesComponent
      },
      {
        path: 'documentacion',
        component: DocumentacionComponent
      },
      {
        path: 'cropper',
        component: CropperJsComponent
      }
    ]
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes,
    {
      scrollPositionRestoration: 'enabled'
    })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
