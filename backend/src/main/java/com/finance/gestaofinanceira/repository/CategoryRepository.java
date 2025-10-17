package com.finance.gestaofinanceira.repository;

import com.finance.gestaofinanceira.model.Category;
import com.finance.gestaofinanceira.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repositório para operações de banco de dados relacionadas à entidade Category.
 * Fornece métodos para busca, criação, atualização e exclusão de categorias.
 */
@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {

    /**
     * Busca todas as categorias de um usuário.
     * 
     * @param user Usuário proprietário das categorias
     * @return Lista de categorias do usuário
     */
    List<Category> findByUser(User user);

    /**
     * Busca categorias ativas de um usuário.
     * 
     * @param user Usuário proprietário das categorias
     * @param active Status de ativação
     * @return Lista de categorias ativas do usuário
     */
    List<Category> findByUserAndActive(User user, Boolean active);

    /**
     * Busca categorias por tipo e usuário.
     * 
     * @param categoryType Tipo da categoria
     * @param user Usuário proprietário das categorias
     * @return Lista de categorias do tipo especificado
     */
    List<Category> findByCategoryTypeAndUser(Category.CategoryType categoryType, User user);

    /**
     * Busca uma categoria específica de um usuário.
     * 
     * @param id ID da categoria
     * @param user Usuário proprietário da categoria
     * @return Optional contendo a categoria se encontrada e pertencer ao usuário
     */
    Optional<Category> findByIdAndUser(Long id, User user);

    /**
     * Busca categorias por nome (busca parcial, case-insensitive).
     * 
     * @param user Usuário proprietário das categorias
     * @param name Nome da categoria (busca parcial)
     * @return Lista de categorias que contenham o nome
     */
    @Query("SELECT c FROM Category c WHERE c.user = :user AND LOWER(c.name) LIKE LOWER(CONCAT('%', :name, '%')) AND c.active = true")
    List<Category> findByUserAndNameContainingIgnoreCase(@Param("user") User user, @Param("name") String name);

    /**
     * Verifica se existe uma categoria com o nome fornecido para o usuário.
     * 
     * @param user Usuário proprietário da categoria
     * @param name Nome da categoria
     * @return true se já existe uma categoria com esse nome
     */
    @Query("SELECT COUNT(c) > 0 FROM Category c WHERE c.user = :user AND LOWER(c.name) = LOWER(:name)")
    boolean existsByUserAndNameIgnoreCase(@Param("user") User user, @Param("name") String name);
}
