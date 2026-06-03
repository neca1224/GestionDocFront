import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentoFisicoComponent } from './documento-fisico.component';

describe('DocumentoFisicoComponent', () => {
  let component: DocumentoFisicoComponent;
  let fixture: ComponentFixture<DocumentoFisicoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DocumentoFisicoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DocumentoFisicoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
