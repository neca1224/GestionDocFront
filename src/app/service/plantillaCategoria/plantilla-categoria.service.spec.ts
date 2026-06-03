import { TestBed } from '@angular/core/testing';

import { PlantillaCategoriaService } from './plantilla-categoria.service';

describe('PlantillaCategoriaService', () => {
  let service: PlantillaCategoriaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlantillaCategoriaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
