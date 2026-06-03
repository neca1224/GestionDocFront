import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComunicacionesOficialesComponent } from './comunicaciones-oficiales.component';

describe('ComunicacionesOficialesComponent', () => {
  let component: ComunicacionesOficialesComponent;
  let fixture: ComponentFixture<ComunicacionesOficialesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ComunicacionesOficialesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ComunicacionesOficialesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
