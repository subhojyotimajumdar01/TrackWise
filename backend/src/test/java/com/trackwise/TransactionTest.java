package com.trackwise;
import com.trackwise.backend.model.Transaction;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
class TransactionTest {
  @Test void testBalanceCalculation(){ Transaction t1=new Transaction(); t1.setAmount(1000.0); t1.setType("INCOME"); Transaction t2=new Transaction(); t2.setAmount(300.0); t2.setType("EXPENSE"); assertEquals(700.0, t1.getAmount()-t2.getAmount()); }
  @Test void testAmountPositive(){ Transaction t=new Transaction(); t.setAmount(500.0); assertTrue(t.getAmount()>0); }
  @Test void testCategoryNotNull(){ Transaction t=new Transaction(); t.setCategory("Food"); assertEquals("Food", t.getCategory()); }
  @Test void testTypeValid(){ Transaction t=new Transaction(); t.setType("EXPENSE"); assertTrue(t.getType().equals("INCOME")||t.getType().equals("EXPENSE")); }
  @Test void testTitleNotEmpty(){ Transaction t=new Transaction(); t.setTitle("Lunch"); assertFalse(t.getTitle().isBlank()); }
}