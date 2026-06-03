import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdministracionDestinosExternosComponent } from './administracion-destinos-externos.component';

describe('AdministracionDestinosExternosComponent', () => {
  let component: AdministracionDestinosExternosComponent;
  let fixture: ComponentFixture<AdministracionDestinosExternosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdministracionDestinosExternosComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdministracionDestinosExternosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
