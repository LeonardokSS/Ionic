import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  constructor() {}
  modalidade = ""
  valorFinal = 0
  quilometros = 0
  alertButtons = ['OK']
  aplicativo = 0
  motorista = 0


  calcularPreco(){

    let valor = 0;

    switch(this.modalidade){
      case'normal':
        valor = (2.5 * this.quilometros) + 5
      break;
      case'superior':
        valor = (3.5 * this.quilometros) + 7.5
      break;
      case'vip':
        valor = (5.5 * this.quilometros) + 10
      break;
    }
    this.valorFinal = valor
    this.aplicativo = (valor * 0.25)
    this.motorista = (valor * 0.75)


  }


  km = 0
  precoCombustivel = 0
  tipogasolina = ''
  redimentoFinal = 0
    combustivel(){
      let valor = 0;
    switch(this.tipogasolina){
      case'gasolina':
        valor = (this.km / 9 ) * (this.precoCombustivel)
      break;
      case'etanol':
         valor = (this.km / 12 ) * (this.precoCombustivel)
      break;
      case'diesel':
         valor = (this.km / 15 ) * (this.precoCombustivel)
      break;
    }
    this.redimentoFinal = valor
  }
    }


