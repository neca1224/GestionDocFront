/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { RadicadoService } from './radicado.service';

describe('Service: Radicado', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [RadicadoService]
    });
  });

  it('should ...', inject([RadicadoService], (service: RadicadoService) => {
    expect(service).toBeTruthy();
  }));
});
