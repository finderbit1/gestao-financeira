package com.finance.gestaofinanceira.security;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTVerificationException;
import com.auth0.jwt.interfaces.DecodedJWT;
import com.auth0.jwt.interfaces.JWTVerifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.util.Date;

/**
 * Utilitário para geração e validação de tokens JWT.
 * Fornece métodos para criar, verificar e extrair informações dos tokens.
 */
@Component
public class JwtUtil {

    @Value("${jwt.secret}")
    private String secret;

    @Value("${jwt.expiration}")
    private Long expiration;

    /**
     * Gera um token JWT para o usuário especificado.
     * 
     * @param userId ID do usuário
     * @param email Email do usuário
     * @return Token JWT gerado
     */
    public String generateToken(Long userId, String email) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + expiration);

        return JWT.create()
                .withSubject(userId.toString())
                .withClaim("email", email)
                .withClaim("userId", userId)
                .withIssuedAt(now)
                .withExpiresAt(expiryDate)
                .sign(Algorithm.HMAC256(secret));
    }

    /**
     * Verifica se o token JWT é válido.
     * 
     * @param token Token JWT a ser verificado
     * @return true se o token é válido, false caso contrário
     */
    public boolean validateToken(String token) {
        try {
            JWTVerifier verifier = JWT.require(Algorithm.HMAC256(secret))
                    .build();
            verifier.verify(token);
            return true;
        } catch (JWTVerificationException e) {
            return false;
        }
    }

    /**
     * Extrai o ID do usuário do token JWT.
     * 
     * @param token Token JWT
     * @return ID do usuário ou null se inválido
     */
    public Long getUserIdFromToken(String token) {
        try {
            DecodedJWT decodedJWT = JWT.decode(token);
            return decodedJWT.getClaim("userId").asLong();
        } catch (Exception e) {
            return null;
        }
    }

    /**
     * Extrai o email do usuário do token JWT.
     * 
     * @param token Token JWT
     * @return Email do usuário ou null se inválido
     */
    public String getEmailFromToken(String token) {
        try {
            DecodedJWT decodedJWT = JWT.decode(token);
            return decodedJWT.getClaim("email").asString();
        } catch (Exception e) {
            return null;
        }
    }

    /**
     * Verifica se o token JWT está expirado.
     * 
     * @param token Token JWT
     * @return true se o token está expirado, false caso contrário
     */
    public boolean isTokenExpired(String token) {
        try {
            DecodedJWT decodedJWT = JWT.decode(token);
            return decodedJWT.getExpiresAt().before(new Date());
        } catch (Exception e) {
            return true;
        }
    }

    /**
     * Extrai o token do header Authorization.
     * 
     * @param authHeader Header Authorization
     * @return Token JWT ou null se não encontrado
     */
    public String extractTokenFromHeader(String authHeader) {
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            return authHeader.substring(7);
        }
        return null;
    }
}
