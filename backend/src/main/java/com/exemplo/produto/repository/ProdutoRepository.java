package com.exemplo.produto.repository;

import com.exemplo.produto.model.Produto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository = acesso ao banco de dados.
 *
 * Ao estender JpaRepository, o Spring já cria métodos prontos:
 * - findAll()      -> lista todos
 * - findById(id)   -> busca por id
 * - save(produto)  -> cria ou atualiza
 * - deleteById(id) -> remove
 *
 * Não precisamos escrever SQL para o CRUD básico.
 */
@Repository
public interface ProdutoRepository extends JpaRepository<Produto, Long> {
}
