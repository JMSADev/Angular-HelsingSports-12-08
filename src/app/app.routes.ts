import { Routes } from '@angular/router';

import { HomeComponent } from './component/home-component/home-component';
import { AtletaComponent } from './component/atleta-component/atleta-component';
import { CorridaComponent } from './component/corrida-component/corrida-component';
import { AtletaListComponent } from './component/atleta-list-component/atleta-list-component';
import { CorridaListComponent } from './component/corrida-list-component/corrida-list-component';
import { InscricaoComponent } from './component/inscricao-component/inscricao-component';

export const routes: Routes = [
    {path:"", redirectTo:"/home", pathMatch: 'full'},
    {path: "home", component:HomeComponent},
    {path: "cadastroAtleta", component:AtletaComponent},
    {path: "cadastroAtleta/:id", component:AtletaComponent},
    {path: "listaAtleta", component:AtletaListComponent},
    {path: "cadastroCorrida", component:CorridaComponent},
    {path: "listaCorrida", component:CorridaListComponent},
    {path: "inscricao", component:InscricaoComponent}
];