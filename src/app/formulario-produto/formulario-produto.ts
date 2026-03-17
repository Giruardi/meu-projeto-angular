import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardProdutoComponent } from '../card-produto/card-produto';

@Component({
  selector: 'app-formulario-produto',
  standalone: true,
  imports: [CommonModule, FormsModule, CardProdutoComponent],
  templateUrl: './formulario-produto.html',
  styleUrl: './formulario-produto.css'
})
export class FormularioProdutoComponent {
  nome: string = '';
  preco: number = 0;

  listaProdutos = signal<any[]>([]);

  salvar() {
    this.listaProdutos.update(lista => [...lista, { 
      nome: this.nome, 
      preco: this.preco 
    }]);
    
    this.nome = '';
    this.preco = 0;
  }
}