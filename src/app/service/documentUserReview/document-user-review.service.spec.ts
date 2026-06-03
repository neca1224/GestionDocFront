import { TestBed } from '@angular/core/testing';

import { DocumentUserReviewService } from './document-user-review.service';

describe('DocumentUserReviewService', () => {
  let service: DocumentUserReviewService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DocumentUserReviewService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
