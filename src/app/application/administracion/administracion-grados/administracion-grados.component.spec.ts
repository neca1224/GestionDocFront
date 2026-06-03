import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdministracionGradosComponent } from './administracion-grados.component';

describe('AdministracionGradosComponent', () => {
  let component: AdministracionGradosComponent;
  let fixture: ComponentFixture<AdministracionGradosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdministracionGradosComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdministracionGradosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
