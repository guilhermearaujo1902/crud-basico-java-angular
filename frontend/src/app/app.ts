import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Produto } from './models/produto';
import { ProdutoService } from './services/produto.service';

/**
 * Componente principal: formulário + lista de produtos.
 * Tudo em uma tela só, para facilitar o aprendizado.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  titulo = 'CRUD de Produto';

  // Lista exibida na tabela
  produtos: Produto[] = [];

  // Objeto ligado ao formulário (two-way binding com [(ngModel)])
  produtoForm: Produto = this.novoProdutoVazio();

  // Se tiver id, estamos editando; se não, estamos criando
  editando = false;

  mensagem = '';

  constructor(private produtoService: ProdutoService) {}

  ngOnInit(): void {
    this.carregarProdutos();
  }

  novoProdutoVazio(): Produto {
    return {
      nome: '',
      descricao: '',
      preco: 0,
      quantidade: 0,
      categoria: ''
    };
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

  salvar(): void {
    if (!this.produtoForm.nome.trim()) {
      this.mensagem = 'Informe o nome do produto.';
      return;
    }

    if (this.editando && this.produtoForm.id != null) {
      // UPDATE
      this.produtoService.atualizar(this.produtoForm.id, this.produtoForm).subscribe({
        next: () => {
          this.mensagem = 'Produto atualizado com sucesso!';
          this.limparFormulario();
          this.carregarProdutos();
        },
        error: () => {
          this.mensagem = 'Erro ao atualizar o produto.';
        }
      });
    } else {
      // CREATE
      this.produtoService.criar(this.produtoForm).subscribe({
        next: () => {
          this.mensagem = 'Produto criado com sucesso!';
          this.limparFormulario();
          this.carregarProdutos();
        },
        error: () => {
          this.mensagem = 'Erro ao criar o produto.';
        }
      });
    }
  }

  editar(produto: Produto): void {
    // Copia os dados para o formulário (evita alterar a lista direto)
    this.produtoForm = { ...produto };
    this.editando = true;
    this.mensagem = `Editando produto #${produto.id}`;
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

  limparFormulario(): void {
    this.produtoForm = this.novoProdutoVazio();
    this.editando = false;
  }
}
