/**
 * Interface do Produto no frontend.
 * Os campos devem bater com o JSON que o Spring devolve.
 */
export interface Produto {
  id?: number;
  nome: string;
  descricao: string;
  preco: number;
  quantidade: number;
  categoria: string;
}
