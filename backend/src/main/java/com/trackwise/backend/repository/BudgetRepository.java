package com.trackwise.backend.repository;
import com.trackwise.backend.model.Budget; import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.JpaRepository; import java.util.List;
public interface BudgetRepository extends JpaRepository<Budget, Long> {
  List<Budget> findByUsername(String username);
  Page<Budget> findByUsername(String username, Pageable pageable);
}
