package com.wallet.service.feign;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.wallet.service.dto.CurrencyResponse;

@FeignClient(name = "currency-conversion-service")
public interface CurrencyConversionClient {

    @GetMapping("/currency-conversion/from/{from}/to/{to}/quantity/{amount}")
    CurrencyResponse convert(
            @PathVariable String from,
            @PathVariable String to,
            @PathVariable Double amount
    );
}