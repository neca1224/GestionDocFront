import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentoEntranteComponent } from './documento-entrante.component';

describe('DocumentoEntranteComponent', () => {
  let component: DocumentoEntranteComponent;
  let fixture: ComponentFixture<DocumentoEntranteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DocumentoEntranteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DocumentoEntranteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
