import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PdfViewerStickerComponent } from './pdf-viewer-sticker.component';

describe('PdfViewerStickerComponent', () => {
  let component: PdfViewerStickerComponent;
  let fixture: ComponentFixture<PdfViewerStickerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PdfViewerStickerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PdfViewerStickerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
