import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdministracionDocumentacionComponent } from './administracion-documentacion.component';

describe('AdministracionDocumentacionComponent', () => {
  let component: AdministracionDocumentacionComponent;
  let fixture: ComponentFixture<AdministracionDocumentacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdministracionDocumentacionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdministracionDocumentacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
