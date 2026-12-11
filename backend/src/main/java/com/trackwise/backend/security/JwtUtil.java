package com.trackwise.backend.security;
import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import java.util.Date;
import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
@Component
public class JwtUtil {
  @Value("${jwt.secret}") private String secret;
  @Value("${jwt.access-expiration}") private long accessExp;
  @Value("${jwt.refresh-expiration}") private long refreshExp;
  private SecretKey key(){ return Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8)); }
  public String generateAccess(String u,String r){ return Jwts.builder().setSubject(u).claim("role",r).claim("type","access").setIssuedAt(new Date()).setExpiration(new Date(System.currentTimeMillis()+accessExp)).signWith(key()).compact(); }
  public String generateRefresh(String u){ return Jwts.builder().setSubject(u).claim("type","refresh").setIssuedAt(new Date()).setExpiration(new Date(System.currentTimeMillis()+refreshExp)).signWith(key()).compact(); }
  public String getUsername(String t){ return parse(t).getSubject(); }
  public String getRole(String t){ return parse(t).get("role",String.class); }
  public boolean isRefresh(String t){ return "refresh".equals(parse(t).get("type",String.class)); }
  public boolean validate(String t){ try{ parse(t); return true; }catch(Exception e){ return false; } }
  private Claims parse(String t){ return Jwts.parserBuilder().setSigningKey(key()).build().parseClaimsJws(t).getBody(); }
}
