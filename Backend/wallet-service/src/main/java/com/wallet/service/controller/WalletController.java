package com.wallet.service.controller;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.wallet.service.WalletService;
import com.wallet.service.entity.Transaction;
import com.wallet.service.entity.Wallet;
import com.wallet.service.repository.TransactionRepository;

@RestController
@RequestMapping("/wallet")
public class WalletController {

    @Autowired
    private WalletService service;

    @Autowired
    private TransactionRepository transactionRepo;

    // GET WALLET
    @GetMapping
    public Wallet getWallet(@RequestHeader("X-Auth-User") String user) {
        return service.getOrCreateWallet(user);
    }

    // ADD MONEY
    @PostMapping("/add")
    public Wallet addMoney(@RequestHeader("X-Auth-User") String user,
                           @RequestParam BigDecimal amount) {

        return service.addMoney(user, amount);
    }

    // CONVERT
    @PostMapping("/convert")
    public Wallet convertCurrency(@RequestHeader("X-Auth-User") String user,
                                 @RequestParam String from,
                                 @RequestParam String to,
                                 @RequestParam BigDecimal amount) {

        return service.convertCurrency(user, from, to, amount);
    }

    // TRANSFER
    @PostMapping("/transfer")
    public Wallet transferMoney(@RequestHeader("X-Auth-User") String fromUser,
                                @RequestParam String toUser,
                                @RequestParam BigDecimal amount) {

        return service.transferMoney(fromUser, toUser, amount);
    }

    // TRANSACTIONS
    @GetMapping("/transactions")
    public List<Transaction> getTransactions(@RequestHeader("X-Auth-User") String user) {

        return transactionRepo.findByUsername(user);
    }
}