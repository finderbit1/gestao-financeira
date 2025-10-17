package com.finance.gestaofinanceira.controller;

import com.finance.gestaofinanceira.dto.UserRequest;
import com.finance.gestaofinanceira.dto.UserResponse;
import com.finance.gestaofinanceira.model.User;
import com.finance.gestaofinanceira.service.UserService;
import com.finance.gestaofinanceira.security.JwtUtil;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Controller para operações relacionadas a usuários.
 * Endpoints protegidos que requerem autenticação JWT.
 */
@RestController
@RequestMapping("/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private JwtUtil jwtUtil;

    /**
     * Obtém o perfil do usuário autenticado.
     * 
     * @param request Requisição HTTP com token JWT
     * @return Dados do usuário autenticado
     */
    @GetMapping("/profile")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<?> getProfile(HttpServletRequest request) {
        try {
            String token = jwtUtil.extractTokenFromHeader(request.getHeader("Authorization"));
            Long userId = jwtUtil.getUserIdFromToken(token);
            
            UserResponse userResponse = userService.getUserById(userId);
            return ResponseEntity.ok(userResponse);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Erro ao buscar perfil");
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    /**
     * Atualiza o perfil do usuário autenticado.
     * 
     * @param request Requisição HTTP com token JWT
     * @param userRequest Novos dados do usuário
     * @return Dados atualizados do usuário
     */
    @PutMapping("/profile")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<?> updateProfile(HttpServletRequest request, 
                                          @Valid @RequestBody UserRequest userRequest) {
        try {
            String token = jwtUtil.extractTokenFromHeader(request.getHeader("Authorization"));
            Long userId = jwtUtil.getUserIdFromToken(token);
            
            UserResponse userResponse = userService.updateUser(userId, userRequest);
            return ResponseEntity.ok(userResponse);
        } catch (IllegalArgumentException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Erro de validação");
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Erro ao atualizar perfil");
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    /**
     * Desativa a conta do usuário autenticado.
     * 
     * @param request Requisição HTTP com token JWT
     * @return Confirmação da desativação
     */
    @DeleteMapping("/profile")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<?> deactivateProfile(HttpServletRequest request) {
        try {
            String token = jwtUtil.extractTokenFromHeader(request.getHeader("Authorization"));
            Long userId = jwtUtil.getUserIdFromToken(token);
            
            userService.deactivateUser(userId);
            
            Map<String, String> response = new HashMap<>();
            response.put("message", "Conta desativada com sucesso");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Erro ao desativar conta");
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    /**
     * Lista todos os usuários ativos (apenas para administradores).
     * 
     * @return Lista de usuários ativos
     */
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getAllUsers() {
        try {
            List<UserResponse> users = userService.getAllActiveUsers();
            return ResponseEntity.ok(users);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Erro ao buscar usuários");
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    /**
     * Obtém um usuário específico por ID (apenas para administradores).
     * 
     * @param id ID do usuário
     * @return Dados do usuário
     */
    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getUserById(@PathVariable Long id) {
        try {
            UserResponse userResponse = userService.getUserById(id);
            return ResponseEntity.ok(userResponse);
        } catch (IllegalArgumentException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Usuário não encontrado");
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Erro ao buscar usuário");
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
}
