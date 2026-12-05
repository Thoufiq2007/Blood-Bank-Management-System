
package com.example.blood.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.blood.Model.DonationCampEntity;
import com.example.blood.Service.DonationCampService;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api")
public class DonationCampController {

    private DonationCampService service;

    public DonationCampController(DonationCampService service) {
        this.service = service;
    }

    @PostMapping("/donation-camps")
    public DonationCampEntity addCamp(@RequestBody DonationCampEntity camp) {
        return service.addCamp(camp);
    }

    @GetMapping("/donation-camps")
    public List<DonationCampEntity> display() {
        return service.displayAll();
    }

    @GetMapping("/donation-camps/{id}")
    public DonationCampEntity getCampById(@PathVariable Long id) {
        return service.getCampById(id);
    }

    @PutMapping("/donation-camps/{id}")
    public DonationCampEntity updateCamp(
            @PathVariable Long id,
            @RequestBody DonationCampEntity camp) {
        return service.updateCamp(id, camp);
    }

    @DeleteMapping("/donation-camps/{id}")
    public String deleteCamp(@PathVariable Long id) {
        try {
            service.deleteCamp(id);
            return "deleted successfully";
        } catch (Exception e) {
            return "something wrong";
        }
    }
}
