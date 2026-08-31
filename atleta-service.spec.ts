import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

import { AtletaService } from './atleta-service';
import { Atleta } from '../models/Atleta';

describe('AtletaService', () => {
  let service: AtletaService;
  let httpMock: HttpTestingController;
  const urlBase = 'https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/atleta';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AtletaService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(AtletaService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    // garante que nenhuma requisição ficou sem resposta/verificação
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('Resultado esperado é calcular corretamente a idade', () => {
    const resultado = service.calcularIdade('1990-03-10')
    expect(resultado).toBe(36);
  });

  it('Deve listar os atletas', () => {
    const atletasMock: Atleta[] = [
      {
        id: 1,
        nome: 'João Silva',
        dataNascimento: '1990-03-10'
      }
    ];

    service.listarAtletas().subscribe(atletas => {
      expect(atletas.length).toBe(1);
      expect(atletas[0].nome).toBe('João Silva');
    });

    const request = httpMock.expectOne(urlBase);
    expect(request.request.method).toBe('GET');
    request.flush(atletasMock);
  });

  it('Deve listar um atleta pelo id', () => {
    const atletaMock: Atleta = {
      id: 1,
      nome: 'João Silva',
      dataNascimento: '1990-03-10'
    };

    service.listarAtleta(1).subscribe(atleta => {
      expect(atleta).toEqual(atletaMock);
    });

    const request = httpMock.expectOne(`${urlBase}/1`);
    expect(request.request.method).toBe('GET');
    request.flush(atletaMock);
  });

  it('Deve salvar um atleta', () => {
    const atletaMock: Atleta = {
      id: 1,
      nome: 'João Silva',
      dataNascimento: '1990-03-10'
    };

    service.salvarAtleta(atletaMock).subscribe(atleta => {
      expect(atleta).toEqual(atletaMock);
    });

    const request = httpMock.expectOne(urlBase);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(atletaMock);
    request.flush(atletaMock);
  });

  it('Deve alterar um atleta', () => {
    const atletaMock: Atleta = {
      id: 1,
      nome: 'João Silva',
      dataNascimento: '1990-03-10'
    };

    service.alterarAtleta(atletaMock).subscribe(atleta => {
      expect(atleta).toEqual(atletaMock);
    });

    const request = httpMock.expectOne(`${urlBase}/1`);
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual(atletaMock);
    request.flush(atletaMock);
  });

  it('Deve excluir um atleta', () => {
    const atletaMock: Atleta = {
      id: 1,
      nome: 'João Silva',
      dataNascimento: '1990-03-10'
    };

    service.excluirAtleta(1).subscribe(resultado => {
      expect(resultado).toEqual(atletaMock);
    });

    const request = httpMock.expectOne(`${urlBase}/1`);
    expect(request.request.method).toBe('DELETE');
    request.flush(atletaMock);
  });
});