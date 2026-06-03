import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentoAdjuntoComponent } from './documento-adjunto.component';

describe('DocumentoAdjuntoComponent', () => {
  let component: DocumentoAdjuntoComponent;
  let fixture: ComponentFixture<DocumentoAdjuntoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DocumentoAdjuntoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DocumentoAdjuntoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
