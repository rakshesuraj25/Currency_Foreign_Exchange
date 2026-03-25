package com.wallet.service.repository;

import java.util.List;


import org.springframework.data.jpa.repository.JpaRepository;

import com.wallet.service.entity.Transaction;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {

	List<Transaction> findByUsername(String username);
}