package com.trackwise.backend.controller;
import com.trackwise.backend.repository.*; import org.springframework.cache.annotation.Cacheable;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate; import java.util.*;
@RestController @RequestMapping("/api/analytics")
public class AnalyticsController {
  private final TransactionRepository txRepo; private final BudgetRepository budgetRepo;
  public AnalyticsController(TransactionRepository t, BudgetRepository b){ this.txRepo=t; this.budgetRepo=b; }
  @GetMapping("/summary") @Cacheable("analytics") @PreAuthorize("hasAnyRole('USER','ADMIN','VIEWER')")
  public Map<String,Object> summary(){
    var txs = txRepo.findAll();
    double total = txs.stream().mapToDouble(t->t.getAmount()!=null?t.getAmount():0).sum();
    Map<String,Double> byCat = new HashMap<>();
    txs.forEach(t->byCat.merge(t.getCategory()!=null?t.getCategory():"Other", t.getAmount()!=null?t.getAmount():0, Double::sum));
    var budgets = budgetRepo.findAll();
    List<Map<String,Object>> alerts = new ArrayList<>();
    int day = LocalDate.now().getDayOfMonth();
    for(var b: budgets){
      double spent = byCat.getOrDefault(b.category, 0.0);
      double limit = b.limitAmount;
      double projected = day>0 ? (spent/day)*30 : spent;
      if(limit>0 && projected > limit){
        alerts.add(Map.of("category", b.category, "spent", spent, "limit", limit, "projected", Math.round(projected), "risk", "HIGH - Will overspend by "+Math.round(projected-limit)));
      }
    }
    return Map.of("totalSpent", total, "byCategory", byCat, "overspendAlerts", alerts, "monthDay", day);
  }
}
