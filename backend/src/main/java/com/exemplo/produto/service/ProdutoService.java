package com.exemplo.produto.service;

import com.exemplo.produto.model.Produto;
import com.exemplo.produto.repository.ProdutoRepository;
import java.util.List;
import org.springframework.stereotype.Service;

/**
 * Service = regras de negócio / orquestra o uso do Repository.
 * O Controller chama o Service; o Service chama o Repository.
 */
@Service
public class ProdutoService {

    private final ProdutoRepository produtoRepository;

    // Injeção de dependência pelo construtor (forma recomendada no Spring)
    public ProdutoService(ProdutoRepository produtoRepository) {
        this.produtoRepository = produtoRepository;
    }

    public List<Produto> listarTodos() {
        return produtoRepository.findAll();
    }

    public Produto buscarPorId(Long id) {
        // orElse(null) evita stream; o controller trata o caso "não encontrado"
        return produtoRepository.findById(id).orElse(null);
    }

    public Produto salvar(Produto produto) {
        return produtoRepository.save(produto);
    }

    public Produto atualizar(Long id, Produto dados) {
        Produto produtoExistente = produtoRepository.findById(id).orElse(null);

        if (produtoExistente == null) {
            return null;
        }

        produtoExistente.setNome(dados.getNome());
        produtoExistente.setDescricao(dados.getDescricao());
        produtoExistente.setPreco(dados.getPreco());
        produtoExistente.setQuantidade(dados.getQuantidade());
        produtoExistente.setCategoria(dados.getCategoria());

        return produtoRepository.save(produtoExistente);
    }

    public boolean excluir(Long id) {
        if (!produtoRepository.existsById(id)) {
            return false;
        }
        produtoRepository.deleteById(id);
        return true;
    }
}
