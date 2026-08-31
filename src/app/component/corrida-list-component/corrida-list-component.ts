import { Component, signal, ChangeDetectorRef } from '@angular/core';
import { Corrida } from '../../models/Corrida';
import { CorridaService } from '../../service/corrida-service';

@Component({
  selector: 'app-corrida-list-component',
  imports: [],
  templateUrl: './corrida-list-component.html',
  styleUrl: './corrida-list-component.css',
})
export class CorridaListComponent {

  listaCorridas = signal<Corrida[]>([]);

  constructor(
    private corridaService: CorridaService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.listar()
  }

  listar() {
    this.corridaService.listarCorridas()
      .subscribe({
        next: (dadosCorridas) => {
          this.listaCorridas.set(dadosCorridas)
          this.cdr.detectChanges()
        },
        error: (msgErro) => {
          console.log("Erro ao listar Corridas ", msgErro)
        }
      })
  }
}