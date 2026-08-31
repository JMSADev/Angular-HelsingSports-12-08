import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { InscricaoService } from '../../service/inscricao-service';
import { Inscricao } from '../../models/Inscricao';
import { AtletaService } from '../../service/atleta-service';
import { Atleta } from '../../models/Atleta';
import { CorridaService } from '../../service/corrida-service';
import { Corrida } from '../../models/Corrida';

@Component({
  selector: 'app-inscricao-component',
  imports: [FormsModule],
  templateUrl: './inscricao-component.html',
  styleUrl: './inscricao-component.css',
})
export class InscricaoComponent {

  listaAtletas = signal<Atleta[]>([]);
  listaCorridas = signal<Corrida[]>([]);

  idAtleta = 0
  idCorrida = 0
  distancia = ''

  constructor(
    private inscricaoService: InscricaoService,
    private atletaService: AtletaService,
    private corridaService: CorridaService,
    private router: Router
  ) { }

  ngOnInit() {
    this.atletaService.listarAtletas().subscribe({
      next: (dados) => this.listaAtletas.set(dados),
      error: (msgErro) => console.log('Erro ao listar Atletas ', msgErro)
    })

    this.corridaService.listarCorridas().subscribe({
      next: (dados) => this.listaCorridas.set(dados),
      error: (msgErro) => console.log('Erro ao listar Corridas ', msgErro)
    })
  }

  salvar() {
    const inscricao = new Inscricao()
    inscricao.idAtleta = this.idAtleta
    inscricao.idCorrida = this.idCorrida
    inscricao.distancia = this.distancia

    this.inscricaoService.salvarInscricao(inscricao).subscribe(() => {
      this.router.navigate(['/home'])
    })
  }
}