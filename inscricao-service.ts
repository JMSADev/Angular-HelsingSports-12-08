import { Injectable } from '@angular/core';
import { Inscricao } from '../models/Inscricao';
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class InscricaoService {

    constructor(private http: HttpClient) { }

    listarInscricoes(): Observable<Inscricao[]> {
        const urlApi = `https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/inscricao`
        return this.http.get<Inscricao[]>(urlApi)
    }

    salvarInscricao(inscricao: Inscricao): Observable<Inscricao> {
        const urlApi = `https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/inscricao`
        return this.http.post<Inscricao>(urlApi, inscricao)
    }
}