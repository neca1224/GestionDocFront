/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { HistorialEventosService } from './historialEventos.service';

describe('Service: HistorialEventos', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [HistorialEventosService]
    });
  });

  it('should ...', inject([HistorialEventosService], (service: HistorialEventosService) => {
    expect(service).toBeTruthy();
  }));
});
