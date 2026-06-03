import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdministracionCargosComponent } from './administracion-cargos.component';

describe('AdministracionCargosComponent', () => {
  let component: AdministracionCargosComponent;
  let fixture: ComponentFixture<AdministracionCargosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdministracionCargosComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdministracionCargosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
