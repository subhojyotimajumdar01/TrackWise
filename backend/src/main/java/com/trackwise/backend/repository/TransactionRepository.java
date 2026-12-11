package com.trackwise.backend.repository;
import com.trackwise.backend.model.Transaction;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.JpaRepository;
public interface TransactionRepository extends JpaRepository<Transaction, Long> {
  Page<Transaction> findByCategory(String category, Pageable pageable);
}
