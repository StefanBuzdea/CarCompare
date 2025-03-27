package com.carcompare.carcomparebackend.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

//CLASA NECESARA PENTRU ACORDAREA DREPTURILOR CORS (DE LA BROWSER)
@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**") // Permite toate endpoint-urile
                .allowedOrigins("http://localhost:3000") // Permite cereri doar de la frontend-ul React
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS") // Permite metodele HTTP specificate
                .allowedHeaders("*") // Permite toate header-ele
                .allowCredentials(true);
    }
}
