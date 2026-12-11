package com.trackwise.backend.model;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
@Entity @Table(name="budgets")
public class Budget {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
  @NotBlank public String category;
  @Positive public double limitAmount;
  public String username;
  public String month;
}
