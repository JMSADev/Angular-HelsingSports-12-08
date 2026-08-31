import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { AtletaService } from '../../service/atleta-service';
import { Atleta } from '../../models/Atleta';

@Component({
  selector: 'app-atleta-component',
  imports: [FormsModule],
  templateUrl: './atleta-component.html',
  styleUrl: './atleta-component.css',
})
export class AtletaComponent {
  nome = '';
  cpf = 0;
  sexo = '';
  dataNascimento = '';
  cep = 0;
  ruaLogradouro = '';
  bairro = '';
  cidade = '';
  uf = '';

  idAtleta = 0;
  editar = false;

  constructor(
    private atletaService: AtletaService,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.idAtleta = Number(this.route.snapshot.paramMap.get('id'));

    if (this.idAtleta > 0) {
      this.editar = true;
      this.carregaDados(this.idAtleta);
    }
  }

  carregaDados(idAtleta: number) {
    this.atletaService.listarAtleta(idAtleta).subscribe({
      next: (dadosAtleta) => {
        this.nome = dadosAtleta.nome;
        this.cpf = dadosAtleta.cpf;
        this.sexo = dadosAtleta.sexo;
        this.dataNascimento = dadosAtleta.dataNascimento;
        this.cep = dadosAtleta.cep;
        this.ruaLogradouro = dadosAtleta.ruaLogradouro;
        this.bairro = dadosAtleta.bairro;
        this.cidade = dadosAtleta.cidade;
        this.uf = dadosAtleta.uf;

        this.cdr.detectChanges();
      },
      error: (msgErro) => {
        console.log('Erro ao carregar Atleta ', msgErro);
      },
    });
  }

  limparDados() {
    this.nome = '';
    this.cpf = 0;
    this.sexo = '';
    this.dataNascimento = '';
    this.cep = 0;
    this.ruaLogradouro = '';
    this.bairro = '';
    this.cidade = '';
    this.uf = '';
  }

  salvar() {
    const atleta = new Atleta();
    atleta.nome = this.nome;
    atleta.cpf = this.cpf;
    atleta.sexo = this.sexo;
    atleta.dataNascimento = this.dataNascimento;
    atleta.cep = this.cep;
    atleta.ruaLogradouro = this.ruaLogradouro;
    atleta.bairro = this.bairro;
    atleta.cidade = this.cidade;
    atleta.uf = this.uf;

    if (this.editar) {
      atleta.id = this.idAtleta;

      this.atletaService.alterarAtleta(atleta).subscribe(() => {
        this.limparDados();
        this.atletaService.listarAtletas();
      });
    } else {
      this.atletaService.salvarAtleta(atleta).subscribe(() => {
        this.limparDados();
        this.atletaService.listarAtletas();
      });
    }
  }
}
