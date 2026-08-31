import { Injectable } from '@angular/core';
import { Corrida } from '../models/Corrida';
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class CorridaService {

    constructor(private http: HttpClient) { }

    listarCorridas(): Observable<Corrida[]> {
        const urlApi = `https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/corrida`
        return this.http.get<Corrida[]>(urlApi)
    }

    salvarCorrida(corrida: Corrida): Observable<Corrida> {
        const urlApi = `https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/corrida`
        return this.http.post<Corrida>(urlApi, corrida)
    }
}