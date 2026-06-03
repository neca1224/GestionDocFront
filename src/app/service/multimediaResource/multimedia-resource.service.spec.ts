import { TestBed } from '@angular/core/testing';

import { MultimediaResourceService } from './multimedia-resource.service';

describe('MultimediaResourceService', () => {
  let service: MultimediaResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MultimediaResourceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
