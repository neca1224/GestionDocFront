import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdministracionDependenciasComponent } from './administracion-dependencias.component';

describe('AdministracionDependenciasComponent', () => {
  let component: AdministracionDependenciasComponent;
  let fixture: ComponentFixture<AdministracionDependenciasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdministracionDependenciasComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdministracionDependenciasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
