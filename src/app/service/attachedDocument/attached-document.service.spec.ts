import { TestBed } from '@angular/core/testing';

import { AttachedDocumentService } from './attached-document.service';

describe('AttachedDocumentService', () => {
  let service: AttachedDocumentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AttachedDocumentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
