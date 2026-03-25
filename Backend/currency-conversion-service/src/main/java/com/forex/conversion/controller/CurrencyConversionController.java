package com.forex.conversion.controller;

import java.math.BigDecimal;

import org.springframework.web.bind.annotation.*;

import com.forex.conversion.model.CurrencyConversion;
import com.forex.conversion.proxy.CurrencyExchangeProxy;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import io.github.resilience4j.retry.annotation.Retry;

@RestController
@RequestMapping("/currency-conversion")
public class CurrencyConversionController {

    private final CurrencyExchangeProxy proxy;

    public CurrencyConversionController(CurrencyExchangeProxy proxy) {
        this.proxy = proxy;
    }

    @CircuitBreaker(name = "currencyConversionCB", fallbackMethod = "fallbackConversion")
    @Retry(name = "currencyConversionRetry")
    @GetMapping("/from/{from}/to/{to}/quantity/{quantity}")
    public CurrencyConversion calculateConversion(
            @PathVariable String from,
            @PathVariable String to,
            @PathVariable BigDecimal quantity,
            @RequestHeader(value = "X-Auth-User", required = false) String user
    ) {

        CurrencyConversion exchangeValue = proxy.retrieveExchangeValue(from, to, user);

        CurrencyConversion response = new CurrencyConversion();
        response.setId(exchangeValue.getId());
        response.setFrom(from);
        response.setTo(to);
        BigDecimal rate = exchangeValue.getConversionMultiple();

        if(rate == null){
            throw new RuntimeException("Conversion rate not found");
        }

        response.setConversionMultiple(rate);
        response.setQuantity(quantity);
        response.setTotalCalculatedAmount(quantity.multiply(rate));
        response.setEnvironment(exchangeValue.getEnvironment() + " via Feign");

        return response;
    }

    // Fallback if exchange service fails
    public CurrencyConversion fallbackConversion(
            String from,
            String to,
            BigDecimal quantity,
            String user,
            Throwable ex
    ) {

        System.out.println("Fallback triggered: " + ex.getMessage());

        return new CurrencyConversion(
                0L,
                from,
                to,
                BigDecimal.ZERO,
                quantity,
                BigDecimal.ZERO,
                "Fallback: Exchange Service Down"
        );
    }
}