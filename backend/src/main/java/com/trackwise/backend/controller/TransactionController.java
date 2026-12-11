package com.trackwise.backend.controller;
import com.trackwise.backend.model.Transaction;
import com.trackwise.backend.repository.TransactionRepository;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.data.domain.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/transactions") @CrossOrigin(origins = "*")
public class TransactionController {
    private final TransactionRepository repo;
    public TransactionController(TransactionRepository repo) { this.repo = repo; }
    @GetMapping @PreAuthorize("hasAnyRole('USER','ADMIN','VIEWER')")
    public Page<Transaction> getAll(@RequestParam(defaultValue="0") int page, @RequestParam(defaultValue="20") int size, @RequestParam(required=false) String category){
        Pageable p = PageRequest.of(page, size, Sort.by("date").descending());
        if(category!=null && !category.isEmpty()) return repo.findByCategory(category, p);
        return repo.findAll(p);
    }
    @PostMapping @PreAuthorize("hasAnyRole('USER','ADMIN')") @CacheEvict(value="analytics", allEntries=true)
    public Transaction create(@RequestBody Transaction t) { return repo.save(t); }
    @DeleteMapping("/{id}") @PreAuthorize("hasAnyRole('USER','ADMIN')") @CacheEvict(value="analytics", allEntries=true)
    public void delete(@PathVariable Long id) { repo.deleteById(id); }
}
