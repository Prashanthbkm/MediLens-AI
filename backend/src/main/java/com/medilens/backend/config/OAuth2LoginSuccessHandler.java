package com.medilens.backend.config;

import com.medilens.backend.entity.User;
import com.medilens.backend.repository.UserRepository;
import com.medilens.backend.service.JwtService;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.Locale;
import java.util.UUID;

@Component
public class OAuth2LoginSuccessHandler extends SimpleUrlAuthenticationSuccessHandler {

    private final UserRepository userRepository;
    private final JwtService jwtService;
    private final String primaryFrontendUrl;

    public OAuth2LoginSuccessHandler(
            UserRepository userRepository,
            JwtService jwtService,
            @Value("${app.frontend-url:http://localhost:5173}") String frontendUrl) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
        this.primaryFrontendUrl = resolvePrimaryFrontendUrl(frontendUrl);
    }

    static String resolvePrimaryFrontendUrl(String frontendUrl) {
        String first = Arrays.stream((frontendUrl == null ? "" : frontendUrl).split(","))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .findFirst()
                .orElse("http://localhost:5173");
        return first.endsWith("/") ? first.substring(0, first.length() - 1) : first;
    }

    @Override
    public void onAuthenticationSuccess(
            HttpServletRequest request,
            HttpServletResponse response,
            Authentication authentication) throws IOException, ServletException {

        OAuth2User oAuth2User = (OAuth2User) authentication.getPrincipal();
        String rawEmail = oAuth2User.getAttribute("email");
        String name = oAuth2User.getAttribute("name");

        if (rawEmail == null || rawEmail.isBlank()) {
            getRedirectStrategy().sendRedirect(request, response, primaryFrontendUrl + "/login?error=oauth_failed");
            return;
        }

        String email = rawEmail.trim().toLowerCase(Locale.ROOT);

        String safeName = (name == null || name.isBlank())
                ? email.substring(0, email.indexOf('@') > 0 ? email.indexOf('@') : email.length())
                : name.trim();

        // 1. Find or create user in database
        User user = userRepository.findByEmail(email).orElseGet(() -> {
            User newUser = new User();
            newUser.setEmail(email);
            newUser.setFullName(safeName);
            // Random hash for OAuth-only users so NOT NULL password constraint is satisfied
            newUser.setPasswordHash(UUID.randomUUID().toString());
            newUser.setRole("USER");
            return userRepository.save(newUser);
        });

        // 2. Generate JWT token
        String token = jwtService.generateToken(user);

        // 3. Redirect to configured frontend /login route, which handles ?token= via loginWithToken()
        String encodedToken = URLEncoder.encode(token, StandardCharsets.UTF_8);
        String targetUrl = primaryFrontendUrl + "/login?token=" + encodedToken;
        getRedirectStrategy().sendRedirect(request, response, targetUrl);
    }
}
