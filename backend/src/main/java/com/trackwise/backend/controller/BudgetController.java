package com.trackwise.backend.controller;
import com.trackwise.backend.model.Budget; import com.trackwise.backend.repository.BudgetRepository;
import org.springframework.data.domain.*; import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*; import jakarta.validation.Valid;
@RestController @RequestMapping("/api/budgets") @CrossOrigin(origins="http://localhost:5173")
public class BudgetController {
  private final BudgetRepository repo; public BudgetController(BudgetRepository r){ repo=r; }
  @GetMapping @PreAuthorize("hasAnyRole('USER','ADMIN','VIEWER')")
  public Page<Budget> all(@RequestParam String username, @RequestParam(defaultValue="0") int page, @RequestParam(defaultValue="20") int size){ return repo.findByUsername(username, PageRequest.of(page,size)); }
  @PostMapping @PreAuthorize("hasAnyRole('USER','ADMIN')") public Budget create(@Valid @RequestBody Budget b){ return repo.save(b); }
  @DeleteMapping("/{id}") @PreAuthorize("hasAnyRole('USER','ADMIN')") public void del(@PathVariable Long id){ repo.deleteById(id); }
}
