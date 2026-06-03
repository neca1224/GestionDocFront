import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentoInternoManComponent } from './documento-interno-man.component';

describe('DocumentoInternoManComponent', () => {
  let component: DocumentoInternoManComponent;
  let fixture: ComponentFixture<DocumentoInternoManComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DocumentoInternoManComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DocumentoInternoManComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
