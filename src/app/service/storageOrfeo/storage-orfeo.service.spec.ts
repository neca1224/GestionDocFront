/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { StorageOrfeoService } from './storage-orfeo.service';

describe('Service: StorageOrfeo', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [StorageOrfeoService]
    });
  });

  it('should ...', inject([StorageOrfeoService], (service: StorageOrfeoService) => {
    expect(service).toBeTruthy();
  }));
});
