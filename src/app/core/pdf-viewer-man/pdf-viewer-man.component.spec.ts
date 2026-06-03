import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PdfViewerManComponent } from './pdf-viewer-man.component';

describe('PdfViewerManComponent', () => {
  let component: PdfViewerManComponent;
  let fixture: ComponentFixture<PdfViewerManComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PdfViewerManComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PdfViewerManComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
