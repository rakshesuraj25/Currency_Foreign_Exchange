package com.forex.exchange.service;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import com.forex.exchange.model.ExchangeRateResponse;
import com.forex.exchange.model.ExchangeValue;
import com.forex.exchange.repository.ExchangeValueRepository;

@Service
public class ExchangeService {

    private static final Logger logger = LoggerFactory.getLogger(ExchangeService.class);

    @Value("${server.port:unknown}")
    private String serverPort;

    @Value("${app.exchangerate.api.key}")
    private String apiKey;

    private final ExchangeValueRepository repository;
    private final RestTemplate restTemplate;

    public ExchangeService(ExchangeValueRepository repository) {
        this.repository = repository;
        this.restTemplate = new RestTemplate();
    }

    public Optional<ExchangeValue> findExchangeValue(String from, String to) {
        return repository.findByFromIgnoreCaseAndToIgnoreCase(from, to);
    }

    public Map<String, Double> getLatestRates(String base) {
        String url = "https://v6.exchangerate-api.com/v6/" + apiKey + "/latest/" + base;
        try {
            ExchangeRateResponse response = restTemplate.getForObject(url, ExchangeRateResponse.class);
            if (response != null && "success".equals(response.getResult())) {
                return response.getConversion_rates();
            }
        } catch (Exception e) {
            logger.error("Failed to fetch real-time rates for {}: {}", base, e.getMessage());
        }

        // Fallback: Provide a minimal set of stable rates if API fails
        logger.warn("Using fallback rates for {}", base);
        return getFallbackRates(base);
    }

    private Map<String, Double> getFallbackRates(String base) {
        Map<String, Double> fallback = new HashMap<>();
        // Always include the base currency with a rate of 1.0
        fallback.put(base.toUpperCase(), 1.0);

        if ("USD".equalsIgnoreCase(base)) {
            fallback.put("INR", 83.25);
            fallback.put("EUR", 0.922);
            fallback.put("GBP", 0.789);
            fallback.put("CAD", 1.352);
            fallback.put("JPY", 151.45);
            fallback.put("AUD", 1.518);
        } else if ("INR".equalsIgnoreCase(base)) {
            fallback.put("USD", 0.012);
            fallback.put("EUR", 0.011);
            fallback.put("GBP", 0.0094);
            fallback.put("CAD", 0.016);
            fallback.put("JPY", 1.82);
            fallback.put("AUD", 0.018);
        } else {
            // Default cross-rates
            fallback.put("USD", 1.0);
            fallback.put("EUR", 0.92);
            fallback.put("INR", 83.0);
        }
        return fallback;
    }
}