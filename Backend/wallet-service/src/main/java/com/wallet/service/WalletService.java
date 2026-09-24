package com.wallet.service;

import java.math.BigDecimal;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.wallet.service.dto.CurrencyResponse;
import com.wallet.service.entity.Transaction;
import com.wallet.service.entity.Wallet;
import com.wallet.service.feign.CurrencyConversionClient;
import com.wallet.service.kafka.KafkaProducerService;
import com.wallet.service.repository.TransactionRepository;
import com.wallet.service.repository.WalletRepository;

@Service
public class WalletService {

    @Autowired
    private WalletRepository walletRepo;

    @Autowired
    private CurrencyConversionClient conversionClient;

    @Autowired
    private TransactionRepository transactionRepo;

    //@Autowired
    //private KafkaProducerService kafkaProducer;

    public Wallet getOrCreateWallet(String user) {
        return walletRepo.findByUsername(user).orElseGet(() -> {
            Wallet w = new Wallet();
            w.setUsername(user);
            w.setBalance(BigDecimal.ZERO);
            w.setCurrency("INR");
            return walletRepo.save(w);
        });
    }

    // ✅ ADD MONEY
    public Wallet addMoney(String user, BigDecimal amount) {

        Wallet wallet = getOrCreateWallet(user);

        wallet.setBalance(wallet.getBalance().add(amount));

        Wallet savedWallet = walletRepo.save(wallet);

        // SAVE TRANSACTION
        Transaction tx = new Transaction();
        tx.setUsername(user);
        tx.setType("ADD");
        tx.setAmount(amount);
        tx.setCurrency("INR");
        transactionRepo.save(tx);

        // 🔥 KAFKA EVENT
        //kafkaProducer.sendEvent("ADD", user, amount);

        return savedWallet;
    }

    // ✅ CONVERT CURRENCY
    @Transactional
    public Wallet convertCurrency(String user, String from, String to, BigDecimal amount) {

        Wallet wallet = getOrCreateWallet(user);

        if (wallet.getBalance().compareTo(amount) < 0) {
            throw new RuntimeException("Insufficient balance");
        }

        CurrencyResponse response =
                conversionClient.convert(from, to, amount.doubleValue());

        Double convertedAmount = response.getTotalCalculatedAmount();

        // Deduct + Add
        wallet.setBalance(wallet.getBalance().subtract(amount));
        wallet.setBalance(wallet.getBalance().add(BigDecimal.valueOf(convertedAmount)));
        wallet.setCurrency(to);

        walletRepo.save(wallet);

        // SAVE TRANSACTION
        Transaction tx = new Transaction();
        tx.setUsername(user);
        tx.setType("CONVERT");
        tx.setAmount(amount);
        tx.setCurrency(from);
        transactionRepo.save(tx);

        // 🔥 KAFKA EVENT
        //kafkaProducer.sendEvent("CONVERT", user, amount);

        return wallet;
    }

    // ✅ TRANSFER MONEY
    @Transactional
    public Wallet transferMoney(String fromUser, String toUser, BigDecimal amount) {

        Wallet sender = getOrCreateWallet(fromUser);
        Wallet receiver = getOrCreateWallet(toUser);

        if (sender.getBalance().compareTo(amount) < 0) {
            throw new RuntimeException("Insufficient balance");
        }

        sender.setBalance(sender.getBalance().subtract(amount));
        receiver.setBalance(receiver.getBalance().add(amount));

        walletRepo.save(sender);
        walletRepo.save(receiver);

        // DEBIT
        Transaction debitTx = new Transaction();
        debitTx.setUsername(fromUser);
        debitTx.setType("TRANSFER_DEBIT");
        debitTx.setAmount(amount);
        debitTx.setCurrency("INR");
        transactionRepo.save(debitTx);

        // CREDIT
        Transaction creditTx = new Transaction();
        creditTx.setUsername(toUser);
        creditTx.setType("TRANSFER_CREDIT");
        creditTx.setAmount(amount);
        creditTx.setCurrency("INR");
        transactionRepo.save(creditTx);

        // 🔥 KAFKA EVENT
        //kafkaProducer.sendEvent("TRANSFER", fromUser, amount);

        return sender;
    }
}