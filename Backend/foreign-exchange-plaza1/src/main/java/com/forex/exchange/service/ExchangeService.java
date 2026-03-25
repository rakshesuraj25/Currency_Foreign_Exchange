package com.forex.exchange.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.forex.exchange.model.ExchangeValue;
import com.forex.exchange.repository.ExchangeValueRepository;

@Service
public class ExchangeService {

	// to inject port/environment info
	@Value("${server.port:unknown}")
	private String serverPort;

	private final ExchangeValueRepository repository;

	public ExchangeService(ExchangeValueRepository repository) {
		this.repository = repository;
	}

	public Optional<ExchangeValue> findExchangeValue(String from, String to) {
        return repository.findByFromIgnoreCaseAndToIgnoreCase(from, to);
    }
}