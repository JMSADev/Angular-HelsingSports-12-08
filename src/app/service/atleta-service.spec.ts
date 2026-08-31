import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { AtletaService } from './atleta-service';

describe('AtletaService', () => {
  let service: AtletaService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AtletaService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(AtletaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('Resultado esperado é calcular corretamente a idade', () => {
    const resultado = service.calcularIdade('1990-03-10')
    expect(resultado).toBe(36);
  });
});