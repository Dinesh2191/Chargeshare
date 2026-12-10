package com.example.pems.service;

import com.example.pems.entity.User;
import com.example.pems.repo.Userrepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class Userser {
    @Autowired
    Userrepo userrepo;

    @Autowired
    GeocodingService geocodingService;

    public User  adddata(User user){
        double[] coordinates =  geocodingService.getCoordinates(
                user.getAddress(),
                user.getCity(),
                String.valueOf(user.getPincode())
        );

        user.setLatitude(String.valueOf(coordinates[0]));
        user.setLongitude(String.valueOf(coordinates[1]));


        return userrepo.save(user);

    }
    public List<User> getall(){
        return userrepo.findAll();
    }
}

