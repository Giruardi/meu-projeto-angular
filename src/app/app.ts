import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header';
import { HomeComponent } from './home/home';
import { FooterComponent } from './footer/footer';
import { CardProdutoComponent } from './card-produto/card-produto';
import { FormularioProdutoComponent } from './formulario-produto/formulario-produto';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, HomeComponent, FooterComponent, CardProdutoComponent, FormularioProdutoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('minha-loja');


  tratarCompra(nomeDoProduto: string) {

    alert(`Você comprou o produto: ${nomeDoProduto}`);


  }
}

