package com.trackwise.backend.config;
import com.trackwise.backend.security.JwtFilter;
import org.springframework.context.annotation.*;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import java.util.List;
@Configuration @EnableWebSecurity @EnableMethodSecurity
public class SecurityConfig {
  private final JwtFilter jwtFilter; public SecurityConfig(JwtFilter f){ this.jwtFilter=f; }
  @Bean public PasswordEncoder encoder(){ return new BCryptPasswordEncoder(); }
  @Bean public SecurityFilterChain filter(HttpSecurity http) throws Exception {
    http.csrf(c->c.disable())
      .cors(c->c.configurationSource(r->{ var cfg=new CorsConfiguration(); cfg.setAllowedOrigins(List.of("http://localhost:5173")); cfg.setAllowedMethods(List.of("*")); cfg.setAllowedHeaders(List.of("*")); cfg.setAllowCredentials(true); return cfg; }))
      .sessionManagement(s->s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
      .authorizeHttpRequests(a->a.requestMatchers("/api/auth/**").permitAll().requestMatchers("/api/admin/**").hasRole("ADMIN").requestMatchers("/api/transactions/**","/api/budgets/**","/api/analytics/**").hasAnyRole("USER","ADMIN","VIEWER").anyRequest().authenticated())
      .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);
    return http.build();
  }
}
