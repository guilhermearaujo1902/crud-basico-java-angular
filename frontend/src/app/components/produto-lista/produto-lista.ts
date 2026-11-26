import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Produto } from '../../interfaces/produto';
import { ProdutoService } from '../../services/produto.service';

/**
 * Tela de listagem: lê e exclui produtos.
 */
@Component({
  selector: 'app-produto-lista',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './produto-lista.html',
  styleUrl: './produto-lista.css'
})
export class ProdutoListaComponent implements OnInit {

  produtos: Produto[] = [];
  mensagem = '';

  constructor(private produtoService: ProdutoService) {}

  ngOnInit(): void {
    this.carregarProdutos();
  }

  carregarProdutos(): void {
    this.produtoService.listar().subscribe({
      next: (lista) => {
        this.produtos = lista;
      },
      error: () => {
        this.mensagem = 'Erro ao carregar produtos. O backend está rodando?';
      }
    });
  }

  excluir(id: number | undefined): void {
    if (id == null) {
      return;
    }

    const confirma = confirm('Deseja realmente excluir este produto?');
    if (!confirma) {
      return;
    }

    this.produtoService.excluir(id).subscribe({
      next: () => {
        this.mensagem = 'Produto excluído com sucesso!';
        this.carregarProdutos();
      },
      error: () => {
        this.mensagem = 'Erro ao excluir o produto.';
      }
    });
  }
}
