package com.forex.gateway.filter;

import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;

import com.forex.gateway.security.JwtUtil;

import reactor.core.publisher.Mono;

@Component
@Order(Ordered.HIGHEST_PRECEDENCE + 10)
public class JwtAuthenticationFilter implements GlobalFilter {

    // APIs that DO NOT require JWT authentication
	private static final String[] WHITELIST = {
	        "/actuator",
	        "/actuator/",
	        "/currency-exchange/",
	        "/currency-conversion/",
	        "/fallback",        
            "/auth/login",
            "/auth/register",
            "/auth/validate"
	};
	
	private boolean isWhiteListed(String path) {
	    for (String s : WHITELIST) {
	        if (path.startsWith(s)) {
	            return true;
	        }
	    }
	    return false;
	}

	@Override
	public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {

	    String path = exchange.getRequest().getURI().getPath();

	    if (isWhiteListed(path) || exchange.getRequest().getMethod().name().equals("OPTIONS")) {
	        return chain.filter(exchange);
	    }

	    String authHeader = exchange.getRequest().getHeaders().getFirst(HttpHeaders.AUTHORIZATION);

	    if (authHeader == null || !authHeader.startsWith("Bearer ")) {
	        exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);
	        return exchange.getResponse().setComplete();
	    }

	    String token = authHeader.substring(7);

	    if (!JwtUtil.isTokenValid(token)) {
	        exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);
	        return exchange.getResponse().setComplete();
	    }

	    String subject = JwtUtil.getSubject(token);

	    // ✅ IMPORTANT FIX
	    ServerHttpRequest mutatedRequest = exchange.getRequest()
	            .mutate()
	            .header("X-Auth-User", subject)
	            .build();

	    return chain.filter(exchange.mutate().request(mutatedRequest).build());
	}
}