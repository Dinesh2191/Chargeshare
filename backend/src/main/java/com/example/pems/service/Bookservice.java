package com.example.pems.service;

import com.example.pems.entity.Booking;
import com.example.pems.repo.Bookrepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class Bookservice {
    @Autowired
    Bookrepo bookrepo;

    public Booking addd(Booking booking){
        return bookrepo.save(booking);


    }
    public List<Booking> getAllBookings(){
        return bookrepo.findAll();
    }


    public void deleteBooking(Integer id){
        bookrepo.deleteById(id);
    }
}

