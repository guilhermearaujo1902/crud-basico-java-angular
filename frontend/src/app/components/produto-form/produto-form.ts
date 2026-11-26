import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Produto } from '../../interfaces/produto';
import { ProdutoService } from '../../services/produto.service';

/**
 * Tela de formulário: cria ou atualiza um produto.
 */
@Component({
  selector: 'app-produto-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './produto-form.html',
  styleUrl: './produto-form.css'
})
export class ProdutoFormComponent implements OnInit {

  produtoForm: Produto = this.novoProdutoVazio();
  editando = false;
  mensagem = '';

  constructor(
    private produtoService: ProdutoService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.editando = true;
      const id = Number(idParam);

      this.produtoService.buscarPorId(id).subscribe({
        next: (produto) => {
          this.produtoForm = produto;
        },
        error: () => {
          this.mensagem = 'Produto não encontrado.';
        }
      });
    }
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

  salvar(): void {
    if (!this.produtoForm.nome.trim()) {
      this.mensagem = 'Informe o nome do produto.';
      return;
    }

    if (this.editando && this.produtoForm.id != null) {
      this.produtoService.atualizar(this.produtoForm.id, this.produtoForm).subscribe({
        next: () => {
          this.router.navigate(['/produtos']);
        },
        error: () => {
          this.mensagem = 'Erro ao atualizar o produto.';
        }
      });
    } else {
      this.produtoService.criar(this.produtoForm).subscribe({
        next: () => {
          this.router.navigate(['/produtos']);
        },
        error: () => {
          this.mensagem = 'Erro ao criar o produto.';
        }
      });
    }
  }
}
