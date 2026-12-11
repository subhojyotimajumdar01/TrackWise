package com.trackwise.backend.model;
import jakarta.persistence.*; import jakarta.validation.constraints.*;
@Entity @Table(name="users", indexes=@Index(name="idx_username", columnList="username"))
public class User {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
  @Column(unique=true, nullable=false) @NotBlank public String username;
  @Column(nullable=false) public String password;
  public String role = "USER";
  public String refreshToken;
  public java.time.LocalDateTime lastSyncAt;
}
