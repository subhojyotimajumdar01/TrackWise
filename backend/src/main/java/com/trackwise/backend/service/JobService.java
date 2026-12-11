package com.trackwise.backend.service;
import com.trackwise.backend.repository.*; import org.springframework.scheduling.annotation.*;
import org.springframework.stereotype.Service; import java.time.LocalDate;
@Service @EnableScheduling
public class JobService {
  private final TransactionRepository txRepo; private final BudgetRepository budgetRepo;
  public JobService(TransactionRepository t, BudgetRepository b){ this.txRepo=t; this.budgetRepo=b; }
  @Scheduled(cron="0 0 9 * * *")
  public void dailyBudgetCheck(){
    System.out.println("[JOB] Daily budget check "+LocalDate.now());
    var txs=txRepo.findAll(); double total=txs.stream().mapToDouble(x->x.getAmount()!=null?x.getAmount():0).sum();
    System.out.println("[JOB] Total spent so far: "+total+" | Budgets: "+budgetRepo.count());
  }
  @Scheduled(cron="0 0 8 1 * *")
  public void monthlyReport(){ System.out.println("[JOB] Monthly report generated for "+LocalDate.now()); }
}
