package com.example.pems.service;

import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Map;

@Service
public class GeocodingService {

    private final RestClient restClient =
            RestClient.builder()
                    .baseUrl("https://nominatim.openstreetmap.org")
                    .build();

    public double[] getCoordinates(String address, String city, String pincode) {

        String query = address + ", " + city + ", " + pincode + ", India";

        List<Map<String, Object>> results = restClient.get()
                .uri(uriBuilder -> uriBuilder
                        .path("/search")
                        .queryParam("q", query)
                        .queryParam("format", "jsonv2")
                        .queryParam("limit", 1)
                        .build())
                .retrieve()
                .body(new ParameterizedTypeReference<>() {});

        if (results == null || results.isEmpty()) {
            throw new RuntimeException("Address not found");
        }

        double latitude = Double.parseDouble(
                results.get(0).get("lat").toString()
        );

        double longitude = Double.parseDouble(
                results.get(0).get("lon").toString()
        );

        return new double[]{latitude, longitude};
    }
}
