package com.trackwise.backend.security;
import jakarta.servlet.*; import jakarta.servlet.http.*; import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter; import java.io.IOException;
import java.util.concurrent.*; import java.util.concurrent.atomic.AtomicInteger;
@Component public class RateLimitFilter extends OncePerRequestFilter {
  private final ConcurrentHashMap<String,AtomicInteger> hits=new ConcurrentHashMap<>();
  private final ConcurrentHashMap<String,Long> window=new ConcurrentHashMap<>();
  @Override protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain) throws ServletException, IOException {
    if(req.getRequestURI().startsWith("/api/auth/")){
      String ip=req.getRemoteAddr(); long now=System.currentTimeMillis();
      window.putIfAbsent(ip,now); hits.putIfAbsent(ip,new AtomicInteger(0));
      if(now-window.get(ip)>60000){ window.put(ip,now); hits.get(ip).set(0); }
      if(hits.get(ip).incrementAndGet()>20){ res.setStatus(429); res.getWriter().write("Too many requests - try in 1 min"); return; }
    }
    chain.doFilter(req,res);
  }
}
