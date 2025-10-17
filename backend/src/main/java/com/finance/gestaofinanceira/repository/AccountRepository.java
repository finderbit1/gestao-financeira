package com.finance.gestaofinanceira.repository;

import com.finance.gestaofinanceira.model.Account;
import com.finance.gestaofinanceira.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repositório para operações de banco de dados relacionadas à entidade Account.
 * Fornece métodos para busca, criação, atualização e exclusão de contas.
 */
@Repository
public interface AccountRepository extends JpaRepository<Account, Long> {

    /**
     * Busca todas as contas de um usuário.
     * 
     * @param user Usuário proprietário das contas
     * @return Lista de contas do usuário
     */
    List<Account> findByUser(User user);

    /**
     * Busca contas ativas de um usuário.
     * 
     * @param user Usuário proprietário das contas
     * @param active Status de ativação
     * @return Lista de contas ativas do usuário
     */
    List<Account> findByUserAndActive(User user, Boolean active);

    /**
     * Busca contas por tipo e usuário.
     * 
     * @param accountType Tipo da conta
     * @param user Usuário proprietário das contas
     * @return Lista de contas do tipo especificado
     */
    List<Account> findByAccountTypeAndUser(Account.AccountType accountType, User user);

    /**
     * Busca uma conta específica de um usuário.
     * 
     * @param id ID da conta
     * @param user Usuário proprietário da conta
     * @return Optional contendo a conta se encontrada e pertencer ao usuário
     */
    Optional<Account> findByIdAndUser(Long id, User user);

    /**
     * Calcula o saldo total de todas as contas ativas de um usuário.
     * 
     * @param userId ID do usuário
     * @return Soma dos saldos das contas ativas
     */
    @Query("SELECT COALESCE(SUM(a.balance), 0) FROM Account a WHERE a.user.id = :userId AND a.active = true")
    Double getTotalBalanceByUserId(@Param("userId") Long userId);

    /**
     * Busca contas com saldo maior que o valor especificado.
     * 
     * @param user Usuário proprietário das contas
     * @param minBalance Saldo mínimo
     * @return Lista de contas com saldo superior ao mínimo
     */
    @Query("SELECT a FROM Account a WHERE a.user = :user AND a.balance >= :minBalance AND a.active = true")
    List<Account> findByUserAndBalanceGreaterThanEqual(@Param("user") User user, @Param("minBalance") Double minBalance);
}
