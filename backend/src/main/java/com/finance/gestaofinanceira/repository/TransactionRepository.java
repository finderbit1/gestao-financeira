package com.finance.gestaofinanceira.repository;

import com.finance.gestaofinanceira.model.Transaction;
import com.finance.gestaofinanceira.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Repositório para operações de banco de dados relacionadas à entidade Transaction.
 * Fornece métodos para busca, criação, atualização e exclusão de transações.
 */
@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    /**
     * Busca todas as transações de um usuário.
     * 
     * @param user Usuário proprietário das transações
     * @param pageable Configuração de paginação
     * @return Página de transações do usuário
     */
    Page<Transaction> findByUser(User user, Pageable pageable);

    /**
     * Busca transações por tipo e usuário.
     * 
     * @param user Usuário proprietário das transações
     * @param transactionType Tipo da transação
     * @param pageable Configuração de paginação
     * @return Página de transações do tipo especificado
     */
    Page<Transaction> findByUserAndTransactionType(User user, Transaction.TransactionType transactionType, Pageable pageable);

    /**
     * Busca transações por conta.
     * 
     * @param user Usuário proprietário das transações
     * @param accountId ID da conta
     * @param pageable Configuração de paginação
     * @return Página de transações da conta especificada
     */
    @Query("SELECT t FROM Transaction t WHERE t.user = :user AND t.account.id = :accountId ORDER BY t.transactionDate DESC")
    Page<Transaction> findByUserAndAccountId(@Param("user") User user, @Param("accountId") Long accountId, Pageable pageable);

    /**
     * Busca transações por categoria.
     * 
     * @param user Usuário proprietário das transações
     * @param categoryId ID da categoria
     * @param pageable Configuração de paginação
     * @return Página de transações da categoria especificada
     */
    @Query("SELECT t FROM Transaction t WHERE t.user = :user AND t.category.id = :categoryId ORDER BY t.transactionDate DESC")
    Page<Transaction> findByUserAndCategoryId(@Param("user") User user, @Param("categoryId") Long categoryId, Pageable pageable);

    /**
     * Busca transações por período.
     * 
     * @param user Usuário proprietário das transações
     * @param startDate Data inicial
     * @param endDate Data final
     * @param pageable Configuração de paginação
     * @return Página de transações no período especificado
     */
    @Query("SELECT t FROM Transaction t WHERE t.user = :user AND t.transactionDate BETWEEN :startDate AND :endDate ORDER BY t.transactionDate DESC")
    Page<Transaction> findByUserAndTransactionDateBetween(@Param("user") User user, 
                                                          @Param("startDate") LocalDateTime startDate, 
                                                          @Param("endDate") LocalDateTime endDate, 
                                                          Pageable pageable);

    /**
     * Calcula o total de receitas de um usuário no período especificado.
     * 
     * @param userId ID do usuário
     * @param startDate Data inicial
     * @param endDate Data final
     * @return Soma das receitas no período
     */
    @Query("SELECT COALESCE(SUM(t.amount), 0) FROM Transaction t WHERE t.user.id = :userId AND t.transactionType = 'INCOME' AND t.transactionDate BETWEEN :startDate AND :endDate AND t.active = true")
    Double getTotalIncomeByUserIdAndPeriod(@Param("userId") Long userId, 
                                          @Param("startDate") LocalDateTime startDate, 
                                          @Param("endDate") LocalDateTime endDate);

    /**
     * Calcula o total de despesas de um usuário no período especificado.
     * 
     * @param userId ID do usuário
     * @param startDate Data inicial
     * @param endDate Data final
     * @return Soma das despesas no período
     */
    @Query("SELECT COALESCE(SUM(t.amount), 0) FROM Transaction t WHERE t.user.id = :userId AND t.transactionType = 'EXPENSE' AND t.transactionDate BETWEEN :startDate AND :endDate AND t.active = true")
    Double getTotalExpenseByUserIdAndPeriod(@Param("userId") Long userId, 
                                           @Param("startDate") LocalDateTime startDate, 
                                           @Param("endDate") LocalDateTime endDate);

    /**
     * Busca transações recentes de um usuário.
     * 
     * @param user Usuário proprietário das transações
     * @param limit Limite de resultados
     * @return Lista das transações mais recentes
     */
    @Query("SELECT t FROM Transaction t WHERE t.user = :user AND t.active = true ORDER BY t.transactionDate DESC")
    List<Transaction> findRecentTransactionsByUser(@Param("user") User user, Pageable pageable);
}
