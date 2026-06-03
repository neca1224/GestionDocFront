import { TestBed } from '@angular/core/testing';

import { DocumentUserSignatureService } from './document-user-signature.service';

describe('DocumentUserSignatureService', () => {
  let service: DocumentUserSignatureService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DocumentUserSignatureService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
