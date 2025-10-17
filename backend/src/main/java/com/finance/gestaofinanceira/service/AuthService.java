package com.finance.gestaofinanceira.service;

import com.finance.gestaofinanceira.dto.AuthRequest;
import com.finance.gestaofinanceira.dto.AuthResponse;
import com.finance.gestaofinanceira.dto.UserRequest;
import com.finance.gestaofinanceira.dto.UserResponse;
import com.finance.gestaofinanceira.model.User;
import com.finance.gestaofinanceira.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

/**
 * Serviço para operações de autenticação e autorização.
 * Gerencia login, registro e geração de tokens JWT.
 */
@Service
public class AuthService {

    @Autowired
    private UserService userService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private AuthenticationManager authenticationManager;

    /**
     * Autentica um usuário e retorna um token JWT.
     * 
     * @param authRequest Credenciais do usuário
     * @return Resposta com token JWT e informações do usuário
     * @throws RuntimeException se credenciais inválidas
     */
    public AuthResponse authenticate(AuthRequest authRequest) {
        try {
            // Autentica o usuário
            Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                    authRequest.getEmail(),
                    authRequest.getPassword()
                )
            );

            // Obtém o usuário autenticado
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            User user = userService.findUserByEmail(userDetails.getUsername());

            // Gera o token JWT
            String token = jwtUtil.generateToken(user.getId(), user.getEmail());

            // Retorna a resposta de autenticação
            return new AuthResponse(token, user.getId(), user.getName(), user.getEmail());

        } catch (Exception e) {
            throw new RuntimeException("Credenciais inválidas", e);
        }
    }

    /**
     * Registra um novo usuário.
     * 
     * @param userRequest Dados do novo usuário
     * @return Resposta com token JWT e informações do usuário
     * @throws IllegalArgumentException se email já existe
     */
    public AuthResponse register(UserRequest userRequest) {
        // Cria o usuário
        UserResponse userResponse = userService.createUser(userRequest);
        
        // Busca o usuário criado para gerar o token
        User user = userService.findUserByEmail(userResponse.getEmail());
        
        // Gera o token JWT
        String token = jwtUtil.generateToken(user.getId(), user.getEmail());
        
        // Retorna a resposta de autenticação
        return new AuthResponse(token, user.getId(), user.getName(), user.getEmail());
    }

    /**
     * Valida um token JWT.
     * 
     * @param token Token JWT a ser validado
     * @return true se token é válido, false caso contrário
     */
    public boolean validateToken(String token) {
        return jwtUtil.validateToken(token);
    }

    /**
     * Extrai o ID do usuário de um token JWT.
     * 
     * @param token Token JWT
     * @return ID do usuário ou null se token inválido
     */
    public Long getUserIdFromToken(String token) {
        return jwtUtil.getUserIdFromToken(token);
    }
}
