package com.example.pems.controller;

import com.example.pems.entity.Booking;
import com.example.pems.service.Bookservice;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/book")
@CrossOrigin(origins ={ "http://localhost:5173", "http://10.181.249.60:5173", "https://chargeshare-tau.vercel.app"})
public class Bookcont {

@Autowired
    Bookservice bookservice;
@PostMapping
    public Booking addd( @RequestBody Booking booking){
        return bookservice.addd(booking);

}
    @GetMapping
    public List<Booking> getAllBookings(){
        return bookservice.getAllBookings();
    }
    @DeleteMapping("/{id}")
    public void deleteBooking(@PathVariable Integer id){
        bookservice.deleteBooking(id);
    }
}

