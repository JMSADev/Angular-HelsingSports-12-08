import { Component, signal, ChangeDetectorRef } from '@angular/core';
import { Atleta } from '../../models/Atleta';
import { AtletaService } from '../../service/atleta-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-atleta-list-component',
  imports: [],
  templateUrl: './atleta-list-component.html',
  styleUrl: './atleta-list-component.css',
})
export class AtletaListComponent {

  listaAtletas = signal<Atleta[]>([]);

  constructor(
    private atletaService: AtletaService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.listar()
  }

  listar() {
    this.atletaService.listarAtletas()
      .subscribe({
        next: (dadosAtletas) => {
          this.listaAtletas.set([...dadosAtletas].sort((a, b) => a.nome.localeCompare(b.nome)))

          this.cdr.detectChanges()
        },
        error: (msgErro) => {
          console.log("Erro ao listar Atletas ", msgErro)
        }
      })
  }

  excluir(id: number) {
    if (confirm("Deseja excluir o Atleta?")) {
      this.atletaService.excluirAtleta(id)
        .subscribe({
          next: () => {
            this.listar()
          },
          error: (msgErro) => {
            console.log("Erro ao excluir Atleta ", msgErro)
          }
        })
    }
  }

  editar(atleta: Atleta) {
    this.router.navigate(['/cadastroAtleta', atleta.id])
  }

  calcularIdade(dataNascimento: string): number {
    return this.atletaService.calcularIdade(dataNascimento)
  }

}