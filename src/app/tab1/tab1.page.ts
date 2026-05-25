import { Component } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import {  Filmes  } from '../mode/Filmes'


@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {

  constructor() {}
  listaFilmes: Filmes[] = [
  {
    nome: 'Minecraft',
    lancamento: '18/11/2011',
    duracao: '∞ horas',
    classificao: 10,
    cartaz: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg',
    generos: ['Sandbox', 'Aventura', 'Sobrevivência'],
    pagina: '/minecraft',
    favorito: false
  },
  {
    nome: 'Grand Theft Auto V',
    lancamento: '17/09/2013',
    duracao: '32h',
    classificao: 9,
    cartaz: 'https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg',
    generos: ['Ação', 'Mundo Aberto', 'Aventura'],
    pagina: '/gta-v',
    favorito: false
  },
  {
    nome: 'Forza Horizon 5',
    lancamento: '09/11/2021',
    duracao: '25h',
    classificao: 10,
    cartaz: 'https://images.pexels.com/photos/7862143/pexels-photo-7862143.jpeg',
    generos: ['Corrida', 'Mundo Aberto', 'Esporte'],
    pagina: '/forza-horizon',
    favorito: false
  },
  {
    nome: 'Valorant',
    lancamento: '02/06/2020',
    duracao: '∞ horas',
    classificao: 8,
    cartaz: 'https://images.pexels.com/photos/7915357/pexels-photo-7915357.jpeg',
    generos: ['FPS', 'Competitivo', 'Ação'],
    pagina: '/valorant',
    favorito: false
  },
  {
    nome: 'Counter-Strike 2',
    lancamento: '27/09/2023',
    duracao: '∞ horas',
    classificao: 9,
    cartaz: 'https://images.pexels.com/photos/9072216/pexels-photo-9072216.jpeg',
    generos: ['FPS', 'Competitivo', 'Ação'],
    pagina: '/cs2',
    favorito: false
  },
  {
    nome: 'Red Dead Redemption 2',
    lancamento: '26/10/2018',
    duracao: '50h',
    classificao: 10,
    cartaz: 'https://images.pexels.com/photos/128756/pexels-photo-128756.jpeg',
    generos: ['Aventura', 'Mundo Aberto', 'Ação'],
    pagina: '/rdr2',
    favorito: false
  },
  {
    nome: 'EA Sports FC 25',
    lancamento: '27/09/2024',
    duracao: '∞ horas',
    classificao: 7,
    cartaz: 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg',
    generos: ['Esporte', 'Futebol', 'Competitivo'],
    pagina: '/fc25',
    favorito: false
  },
  {
    nome: 'Cyberpunk 2077',
    lancamento: '10/12/2020',
    duracao: '25h',
    classificao: 8,
    cartaz: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg',
    generos: ['RPG', 'Ficção científica', 'Ação'],
    pagina: '/cyberpunk',
    favorito: false
  },
  {
    nome: 'Call of Duty: Warzone',
    lancamento: '10/03/2020',
    duracao: '∞ horas',
    classificao: 8,
    cartaz: 'https://images.pexels.com/photos/7915287/pexels-photo-7915287.jpeg',
    generos: ['FPS', 'Battle Royale', 'Ação'],
    pagina: '/warzone',
    favorito: false
  },
  {
    nome: 'League of Legends',
    lancamento: '27/10/2009',
    duracao: '∞ horas',
    classificao: 8,
    cartaz: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg',
    generos: ['MOBA', 'Estratégia', 'Competitivo'],
    pagina: '/lol',
    favorito: false
  },
  {
    nome: 'The Witcher 3',
    lancamento: '19/05/2015',
    duracao: '52h',
    classificao: 10,
    cartaz: 'https://images.pexels.com/photos/7915437/pexels-photo-7915437.jpeg',
    generos: ['RPG', 'Aventura', 'Fantasia'],
    pagina: '/witcher3',
    favorito: false
  },
  {
    nome: 'Payday 2',
    lancamento: '13/08/2013',
    duracao: '∞ horas',
    classificao: 9,
    cartaz: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg',
    generos: ['Co-op', 'Ação', 'FPS'],
    pagina: '/payday2',
    favorito: false
  }
];
}
