package com.example.pems.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;
import lombok.NoArgsConstructor;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;

@Entity
@NoArgsConstructor
@Data
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    int id;
    String name;
    String address;
    String city;
    Long pincode;
    String chargerType;
    String chargingSpeed;
    int price;
    String availableFrom;
    String availableTo;
    String longitude;
    String latitude;



    public User(String name, String address, String city, Long pincode, String chargerType, String chargingSpeed, int price, String availableFrom, String availableTo) {
        this.name = name;
        this.address = address;
        this.city = city;
        this.pincode = pincode;
        this.chargerType = chargerType;
        this.chargingSpeed = chargingSpeed;
        this.price = price;
        this.availableFrom = availableFrom;
        this.availableTo = availableTo;
        this.longitude = longitude;
        this.latitude = latitude;

    }
}

