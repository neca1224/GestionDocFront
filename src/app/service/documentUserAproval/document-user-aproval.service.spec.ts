import { TestBed } from '@angular/core/testing';

import { DocumentUserAprovalService } from './document-user-aproval.service';

describe('DocumentUserAprovalService', () => {
  let service: DocumentUserAprovalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DocumentUserAprovalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
