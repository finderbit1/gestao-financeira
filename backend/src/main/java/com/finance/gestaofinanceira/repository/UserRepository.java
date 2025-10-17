package com.finance.gestaofinanceira.repository;

import com.finance.gestaofinanceira.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repositório para operações de banco de dados relacionadas à entidade User.
 * Fornece métodos para busca, criação, atualização e exclusão de usuários.
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /**
     * Busca um usuário pelo email.
     * 
     * @param email Email do usuário
     * @return Optional contendo o usuário se encontrado
     */
    Optional<User> findByEmail(String email);

    /**
     * Verifica se existe um usuário com o email fornecido.
     * 
     * @param email Email a ser verificado
     * @return true se o email já existe, false caso contrário
     */
    boolean existsByEmail(String email);

    /**
     * Busca usuários ativos.
     * 
     * @param active Status de ativação
     * @return Lista de usuários ativos
     */
    @Query("SELECT u FROM User u WHERE u.active = :active")
    java.util.List<User> findByActive(@Param("active") Boolean active);

    /**
     * Busca usuário por email e status ativo.
     * 
     * @param email Email do usuário
     * @param active Status de ativação
     * @return Optional contendo o usuário se encontrado e ativo
     */
    @Query("SELECT u FROM User u WHERE u.email = :email AND u.active = :active")
    Optional<User> findByEmailAndActive(@Param("email") String email, @Param("active") Boolean active);
}
