import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CoreModule } from './core/core.module';
import { ApplicationModule } from './application/application.module';
import { HttpClient, HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { MatTooltipModule } from '@angular/material/tooltip';
import { PdfViewerModule } from 'ng2-pdf-viewer';

import { NgxMatSelectSearchModule } from 'ngx-mat-select-search';
import { MatSelectModule } from '@angular/material/select';
import { JwtModule } from '@auth0/angular-jwt';
import { JwtInterceptorService } from './service/jwt/jwt-interceptor.service';
import { SplashScreenComponent } from './core/splash-screen/splash-screen.component';

@NgModule({
  declarations: [
    AppComponent,
    SplashScreenComponent,
  ],
  imports: [
    ApplicationModule,
    BrowserModule,
    AppRoutingModule,
    NgbModule,
    BrowserAnimationsModule,
    HttpClientModule,
    CoreModule,
    FormsModule,
    MatSelectModule,
    MatTooltipModule,
    NgxMatSelectSearchModule,
    PdfViewerModule,
    JwtModule.forRoot({
      config: {
        tokenGetter: () => { return sessionStorage.getItem('_ctxSession') },
        allowedDomains: [],
      },
    }),
  ],
  schemas:[CUSTOM_ELEMENTS_SCHEMA],
  exports: [
    ApplicationModule,
    CoreModule,
  ],
  providers: [
    { 
      provide: HTTP_INTERCEPTORS, 
      useClass: JwtInterceptorService, 
      multi: true 
    },
    HttpClient
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
