package com.wallet.service.kafka;

import java.math.BigDecimal;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import com.wallet.service.event.WalletEvent;

//@Service
public class KafkaProducerService {

    @Autowired
    private KafkaTemplate<String, Object> kafkaTemplate;

    public void sendEvent(String type, String user, BigDecimal amount) {

        WalletEvent event = new WalletEvent();
        event.setType(type);
        event.setUsername(user);
        event.setAmount(amount);

        // kafkaTemplate.send("wallet-transactions", event);
    }
}