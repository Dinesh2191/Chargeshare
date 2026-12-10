package com.example.pems.controller;

import com.example.pems.entity.User;
import com.example.pems.service.Userser;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/user")
@CrossOrigin(origins ={ "http://localhost:5173","http://10.181.249.60:5173", "https://chargeshare-tau.vercel.app"})

public class Usercon {
    @Autowired
    Userser userser;

    @PostMapping
     public User  adddata(@RequestBody  User user){
        return userser.adddata(user);
    }
        @GetMapping
        public List<User> getall() {
            return userser.getall();
        }





}

