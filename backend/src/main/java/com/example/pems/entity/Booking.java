package com.example.pems.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@NoArgsConstructor
@Data
public class Booking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    int id;

    String name;
    String carType;
    String chargingCapacity;
    String timeNeeded;
    String paymentMethod;

    public Booking(String name, String carType, String chargingCapacity, String timeNeeded, String paymentMethod) {
        this.name = name;
        this.carType = carType;
        this.chargingCapacity = chargingCapacity;
        this.timeNeeded = timeNeeded;
        this.paymentMethod = paymentMethod;
    }
}

