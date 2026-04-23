package com.forex.exchange.controller;

import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.forex.exchange.model.ExchangeValue;
import com.forex.exchange.service.ExchangeService;

@RestController
@RequestMapping("/currency-exchange")
public class CurrencyExchangeController {

    @Value("${server.port}")
    private String port;

    private final ExchangeService exchangeService;

    public CurrencyExchangeController(ExchangeService exchangeService) {
        this.exchangeService = exchangeService;
    }

    @GetMapping("/from/{from}/to/{to}")
    public ExchangeValue retrieveExchangeValue(
            @PathVariable String from,
            @PathVariable String to) {

        ExchangeValue value = exchangeService
                .findExchangeValue(from, to)
                .orElseThrow(() -> new RuntimeException("Currency pair not found"));

        value.setEnvironment(port);

        return value;
    }

    @GetMapping("/rates/{base}")
    public ResponseEntity<Map<String, Double>> getRates(@PathVariable String base) {
        Map<String, Double> rates = exchangeService.getLatestRates(base);
        return ResponseEntity.ok(rates);
    }
}