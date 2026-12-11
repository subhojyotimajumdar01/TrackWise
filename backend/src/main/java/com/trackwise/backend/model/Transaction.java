package com.trackwise.backend.model;
import jakarta.persistence.*;
import java.time.LocalDate;
@Entity
@Table(name = "transactions", indexes = {@Index(name="idx_tx_category", columnList="category"), @Index(name="idx_tx_date", columnList="date")})
public class Transaction {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    private String title; private Double amount; private String type; private String category; private LocalDate date;
    public Long getId() { return id; } public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; } public void setTitle(String title) { this.title = title; }
    public Double getAmount() { return amount; } public void setAmount(Double amount) { this.amount = amount; }
    public String getType() { return type; } public void setType(String type) { this.type = type; }
    public String getCategory() { return category; } public void setCategory(String category) { this.category = category; }
    public LocalDate getDate() { return date; } public void setDate(LocalDate date) { this.date = date; }
}
