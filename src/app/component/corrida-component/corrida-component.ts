import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CorridaService } from '../../service/corrida-service';
import { Corrida } from '../../models/Corrida';
 
@Component({
  selector: 'app-corrida-component',
  imports: [FormsModule],
  templateUrl: './corrida-component.html',
  styleUrl: './corrida-component.css',
})
export class CorridaComponent {
  descricao = ''
  data = ''
  distancia5km = false
  distancia10km = false
  distancia25km = false
 
  constructor(
    private corridaService: CorridaService,
    private router: Router
  ) { }
 
  limparDados() {
    this.descricao = ''
    this.data = ''
    this.distancia5km = false
    this.distancia10km = false
    this.distancia25km = false
  }
 
  salvar() {
    const corrida = new Corrida()
    corrida.descricao = this.descricao
    corrida.data = this.data
    corrida.distancia5km = this.distancia5km
    corrida.distancia10km = this.distancia10km
    corrida.distancia25km = this.distancia25km
 
    this.corridaService.salvarCorrida(corrida).subscribe(() => {
      this.limparDados()
      this.router.navigate(['/listaCorrida'])
    })
  }
}