package com.wallet.service.entity;

import java.math.BigDecimal;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;

@Entity
public class Wallet {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private String username;
	private BigDecimal balance;
	private String currency;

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

	// ✅ Getter for balance
	public BigDecimal getBalance() {
		return balance;
	}

	// ✅ Setter for balance
	public void setBalance(BigDecimal balance) {
		this.balance = balance;
	}

	// ✅ Getter for currency
	public String getCurrency() {
		return currency;
	}

	// ✅ Setter for currency
	public void setCurrency(String currency) {
		this.currency = currency;
	}

}
