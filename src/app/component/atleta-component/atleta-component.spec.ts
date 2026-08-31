import { TestBed } from '@angular/core/testing';

import { AtletaService } from '../../../service/atleta-service';
import { provideHttpClient } from '@angular/common/http';

import { Atleta } from '../../../models/Atleta';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

describe('AtletaListComponent', () => {
  let service: AtletaService;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        AtletaService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    service = TestBed.inject(AtletaService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('Resultado esperado é calcular corretamente a idade', () => {
    const resultado = service.calcularIdade('1976-02-28')
    expect(resultado).toBe(50);
  });

  it('Resultado esperado é listar corretamente os atletas', () => {
    const atletas: Atleta[] = [
      {
        "nome": "Rute",
        "cpf": 78945612300,
        "sexo": "",
        "cep": 49001456,
        "rua_logradouro": "Rua Capela",
        "bairro": "Centro",
        "cidade": "Aracaju",
        "uf": "SE",
        "data_nascimento": "1980-02-12",
        "id": 1
      },
      {
        "nome": "Maria",
        "cpf": 78945612300,
        "sexo": "",
        "cep": 49001456,
        "rua_logradouro": "Rua Capela",
        "bairro": "Centro",
        "cidade": "Aracaju",
        "uf": "SE",
        "data_nascimento": "1980-02-12",
        "id": 2
      }
    ]

    service.listarAtletas().subscribe(result => {
      expect(result).toEqual(atletas)
    })

    // ---- ESSA PARTE AINDA NÃO APARECEU NO PRINT ----
    // é o que "entrega" a resposta falsa pro subscribe acima.
    // provavelmente é isso que ele digita a seguir:

    const requizi = httpMock.expectOne('URL_DA_API_QUE_ELE_USA_NO_LISTARATLETAS')
    req.flush(atletas)
  })

  afterEach(() => {
    // garante que nenhuma chamada HTTP ficou "pendurada" sem resposta
    httpMock.verify();
  });
});