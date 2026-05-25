import { Component, OnInit } from '@angular/core';

interface Destino {
  pais: string;
  cidades: string;
  continente: string;
  preco: number;
  melhorEpoca: string;
  imagem: string;
  vantagens: string[];
  avaliacao: number;
  categoria: string;
  favorito: boolean;
}

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page implements OnInit {

  // IMPORTANTE: Adicione esta linha para o HTML parar de dar erro
  public precoMax: number = 30000;

  private readonly listaCompleta: Destino[] = [
  {
    pais: 'Japão',
    cidades: 'Tóquio, Kyoto e Osaka',
    continente: 'Ásia',
    preco: 12000,
    melhorEpoca: 'Março - Maio',
    imagem: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf',
    vantagens: ['Tecnologia', 'Cultura'],
    avaliacao: 4.9,
    categoria: 'Apartamentos',
    favorito: false
  },
  {
    pais: 'Suíça',
    cidades: 'Zurique, Genebra e Alpes',
    continente: 'Europa',
    preco: 18000,
    melhorEpoca: 'Dezembro - Fevereiro',
    imagem: 'https://images.unsplash.com/photo-1527668752968-14dc70a27c95',
    vantagens: ['Neve', 'Paisagens'],
    avaliacao: 5.0,
    categoria: 'Casas',
    favorito: false
  },
  {
    pais: 'França',
    cidades: 'Paris e Riviera Francesa',
    continente: 'Europa',
    preco: 14000,
    melhorEpoca: 'Abril - Junho',
    imagem: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34',
    vantagens: ['Museus', 'Gastronomia'],
    avaliacao: 4.8,
    categoria: 'Apartamentos',
    favorito: false
  },
  {
    pais: 'Itália',
    cidades: 'Roma, Veneza e Milão',
    continente: 'Europa',
    preco: 13500,
    melhorEpoca: 'Abril - Outubro',
    imagem: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963',
    vantagens: ['História', 'Arquitetura'],
    avaliacao: 4.9,
    categoria: 'Casas',
    favorito: false
  },
  {
    pais: 'Maldivas',
    cidades: 'Resorts paradisíacos',
    continente: 'Ásia',
    preco: 25000,
    melhorEpoca: 'Novembro - Abril',
    imagem: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd',
    vantagens: ['Praias', 'Luxo'],
    avaliacao: 4.9,
    categoria: 'Casas',
    favorito: false
  },
  {
    pais: 'Noruega',
    cidades: 'Oslo e Fiordes',
    continente: 'Europa',
    preco: 19000,
    melhorEpoca: 'Dezembro - Março',
    imagem: 'https://images.unsplash.com/photo-1517935706615-2717063c2225',
    vantagens: ['Aurora Boreal', 'Natureza'],
    avaliacao: 5.0,
    categoria: 'Casas',
    favorito: false
  },
  {
    pais: 'Brasil',
    cidades: 'Rio e Nordeste',
    continente: 'América do Sul',
    preco: 4500,
    melhorEpoca: 'Ano inteiro',
    imagem: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325',
    vantagens: ['Praias', 'Cultura'],
    avaliacao: 4.8,
    categoria: 'Apartamentos',
    favorito: false
  },
  {
    pais: 'Canadá',
    cidades: 'Toronto e Vancouver',
    continente: 'América do Norte',
    preco: 16000,
    melhorEpoca: 'Junho - Setembro',
    imagem: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce',
    vantagens: ['Segurança', 'Lagos'],
    avaliacao: 4.9,
    categoria: 'Apartamentos',
    favorito: false
  },
  {
    pais: 'Grécia',
    cidades: 'Santorini e Atenas',
    continente: 'Europa',
    preco: 15500,
    melhorEpoca: 'Maio - Setembro',
    imagem: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963',
    vantagens: ['Vistas', 'História'],
    avaliacao: 4.9,
    categoria: 'Casas',
    favorito: false
  }
];

  public destinosFiltrados: Destino[] = [];
  public termoBusca: string = '';

  constructor() {}

  ngOnInit() {
    this.destinosFiltrados = [...this.listaCompleta];
  }

  filtrarCategoria(categoria: string) {
    this.destinosFiltrados = this.listaCompleta.filter(d => d.categoria === categoria);
  }

  buscar(event: any) {
    const valor = event.target.value.toLowerCase();
    this.destinosFiltrados = this.listaCompleta.filter(d =>
      d.pais.toLowerCase().includes(valor) || d.cidades.toLowerCase().includes(valor)
    );
  }

  // ATUALIZADO: Agora ele salva o valor na variável precoMax
  filtrarPreco(event: any) {
    this.precoMax = event.detail.value.upper || event.detail.value;
    this.destinosFiltrados = this.listaCompleta.filter(d => d.preco <= this.precoMax);
  }

  toggleFavorito(destino: Destino) {
    destino.favorito = !destino.favorito;
  }

  resetar() {
    this.precoMax = 30000; // Resetar o valor do slider também
    this.destinosFiltrados = [...this.listaCompleta];
  }
}
