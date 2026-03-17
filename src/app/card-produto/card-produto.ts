import { Component, input, output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-card-produto',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card-produto.html',
  styleUrl: './card-produto.css'
})
export class CardProdutoComponent implements OnInit {

  nome = input.required<string>();
  preco = input<number>(0);
  disponivel = input<boolean>(true);

  comprarProduto = output<string>();

  comprar() {
    this.comprarProduto.emit(this.nome());
  }


  ngOnInit() {
    console.log(`Card carregado: ${this.nome()}`);
  }
}