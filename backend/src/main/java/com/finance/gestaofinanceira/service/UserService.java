package com.finance.gestaofinanceira.service;

import com.finance.gestaofinanceira.dto.UserRequest;
import com.finance.gestaofinanceira.dto.UserResponse;
import com.finance.gestaofinanceira.model.User;
import com.finance.gestaofinanceira.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * Serviço para operações relacionadas a usuários.
 * Implementa UserDetailsService para integração com Spring Security.
 */
@Service
@Transactional
public class UserService implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    /**
     * Carrega um usuário pelo email para autenticação.
     * 
     * @param email Email do usuário
     * @return UserDetails do usuário
     * @throws UsernameNotFoundException se usuário não encontrado
     */
    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        User user = userRepository.findByEmailAndActive(email, true)
                .orElseThrow(() -> new UsernameNotFoundException("Usuário não encontrado: " + email));
        
        return org.springframework.security.core.userdetails.User.builder()
                .username(user.getEmail())
                .password(user.getPassword())
                .authorities("ROLE_USER")
                .build();
    }

    /**
     * Cria um novo usuário.
     * 
     * @param userRequest Dados do usuário
     * @return Usuário criado
     * @throws IllegalArgumentException se email já existe
     */
    public UserResponse createUser(UserRequest userRequest) {
        // Verifica se email já existe
        if (userRepository.existsByEmail(userRequest.getEmail())) {
            throw new IllegalArgumentException("Email já cadastrado: " + userRequest.getEmail());
        }

        // Cria novo usuário
        User user = new User();
        user.setName(userRequest.getName());
        user.setEmail(userRequest.getEmail());
        user.setPassword(passwordEncoder.encode(userRequest.getPassword()));
        user.setPhone(userRequest.getPhone());
        user.setActive(true);

        User savedUser = userRepository.save(user);
        return new UserResponse(savedUser);
    }

    /**
     * Busca um usuário pelo ID.
     * 
     * @param id ID do usuário
     * @return Usuário encontrado
     * @throws IllegalArgumentException se usuário não encontrado
     */
    @Transactional(readOnly = true)
    public UserResponse getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Usuário não encontrado: " + id));
        
        return new UserResponse(user);
    }

    /**
     * Busca um usuário pelo email.
     * 
     * @param email Email do usuário
     * @return Usuário encontrado
     * @throws IllegalArgumentException se usuário não encontrado
     */
    @Transactional(readOnly = true)
    public UserResponse getUserByEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Usuário não encontrado: " + email));
        
        return new UserResponse(user);
    }

    /**
     * Busca um usuário (entidade) pelo email.
     * 
     * @param email Email do usuário
     * @return Usuário encontrado
     * @throws IllegalArgumentException se usuário não encontrado
     */
    @Transactional(readOnly = true)
    public User findUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Usuário não encontrado: " + email));
    }

    /**
     * Atualiza os dados de um usuário.
     * 
     * @param id ID do usuário
     * @param userRequest Novos dados do usuário
     * @return Usuário atualizado
     * @throws IllegalArgumentException se usuário não encontrado
     */
    public UserResponse updateUser(Long id, UserRequest userRequest) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Usuário não encontrado: " + id));

        // Verifica se email mudou e se já existe
        if (!user.getEmail().equals(userRequest.getEmail()) && 
            userRepository.existsByEmail(userRequest.getEmail())) {
            throw new IllegalArgumentException("Email já cadastrado: " + userRequest.getEmail());
        }

        // Atualiza dados
        user.setName(userRequest.getName());
        user.setEmail(userRequest.getEmail());
        user.setPhone(userRequest.getPhone());
        
        // Atualiza senha se fornecida
        if (userRequest.getPassword() != null && !userRequest.getPassword().isEmpty()) {
            user.setPassword(passwordEncoder.encode(userRequest.getPassword()));
        }

        User savedUser = userRepository.save(user);
        return new UserResponse(savedUser);
    }

    /**
     * Desativa um usuário (soft delete).
     * 
     * @param id ID do usuário
     * @throws IllegalArgumentException se usuário não encontrado
     */
    public void deactivateUser(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Usuário não encontrado: " + id));
        
        user.setActive(false);
        userRepository.save(user);
    }

    /**
     * Lista todos os usuários ativos.
     * 
     * @return Lista de usuários ativos
     */
    @Transactional(readOnly = true)
    public List<UserResponse> getAllActiveUsers() {
        return userRepository.findByActive(true)
                .stream()
                .map(UserResponse::new)
                .collect(Collectors.toList());
    }

    /**
     * Verifica se um usuário existe pelo email.
     * 
     * @param email Email do usuário
     * @return true se usuário existe, false caso contrário
     */
    @Transactional(readOnly = true)
    public boolean userExists(String email) {
        return userRepository.existsByEmail(email);
    }
}
