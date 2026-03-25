package com.wallet.service.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;



@Entity
@Table(name = "transactions")
public class Transaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String username;
    private String type; // ADD / CONVERT

    private BigDecimal amount;
    private String currency;

    private LocalDateTime createdAt = LocalDateTime.now();

    // ✅ Getter for id
    public Long getId() {
        return id;
    }

    // ✅ Setter for id
    public void setId(Long id) {
        this.id = id;
    }

    // ✅ Getter for username
    public String getUsername() {
        return username;
    }

    // ✅ Setter for username
    public void setUsername(String username) {
        this.username = username;
    }

    // ✅ Getter for type
    public String getType() {
        return type;
    }

    // ✅ Setter for type
    public void setType(String type) {
        this.type = type;
    }

    // ✅ Getter for amount
    public BigDecimal getAmount() {
        return amount;
    }

    // ✅ Setter for amount
    public void setAmount(BigDecimal amount) {
        this.amount = amount;
    }

    // ✅ Getter for currency
    public String getCurrency() {
        return currency;
    }

    // ✅ Setter for currency
    public void setCurrency(String currency) {
        this.currency = currency;
    }

    // ✅ Getter for createdAt
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    // ❗ Optional setter (usually not needed since auto-set)
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}