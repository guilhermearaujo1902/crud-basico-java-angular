import { Routes } from '@angular/router';
import { ProdutoListaComponent } from './components/produto-lista/produto-lista';
import { ProdutoFormComponent } from './components/produto-form/produto-form';

/**
 * Rotas simples do CRUD de Produto.
 *
 * /                  -> redireciona para a lista
 * /produtos          -> lista
 * /produtos/novo     -> formulário de criação
 * /produtos/editar/:id -> formulário de edição
 */
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'produtos' },
  { path: 'produtos', component: ProdutoListaComponent },
  { path: 'produtos/novo', component: ProdutoFormComponent },
  { path: 'produtos/editar/:id', component: ProdutoFormComponent },
  { path: '**', redirectTo: 'produtos' }
];
