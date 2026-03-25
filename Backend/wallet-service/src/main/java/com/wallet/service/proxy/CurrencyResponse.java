package com.wallet.service.proxy;

public class CurrencyResponse {

    private Double conversionMultiple;
    private Double totalCalculatedAmount;

    public Double getTotalCalculatedAmount() {
        return totalCalculatedAmount;
    }

    public void setTotalCalculatedAmount(Double totalCalculatedAmount) {
        this.totalCalculatedAmount = totalCalculatedAmount;
    }
}