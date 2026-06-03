import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentoExternoComponent } from './documento-externo.component';

describe('DocumentoExternoComponent', () => {
  let component: DocumentoExternoComponent;
  let fixture: ComponentFixture<DocumentoExternoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DocumentoExternoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DocumentoExternoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
