
package com.example.blood.DAO;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.blood.Model.DonationCampEntity;
import com.example.blood.Repository.DonationCampRepository;

@Component
public class DonationCampDao {

    private DonationCampRepository repository;

    public DonationCampDao(DonationCampRepository repository) {
        this.repository = repository;
    }

    public DonationCampEntity addCamp(DonationCampEntity camp) {
        return repository.save(camp);
    }

    public List<DonationCampEntity> displayAll() {
        return repository.findAll();
    }

    public DonationCampEntity getCampById(Long id) {
        return repository.findById(id).orElse(null);
    }

    public DonationCampEntity updateCamp(Long id, DonationCampEntity camp) {

        DonationCampEntity existing = repository.findById(id).orElseThrow();

        existing.setCampName(camp.getCampName());
        existing.setOrganizerName(camp.getOrganizerName());
        existing.setVenue(camp.getVenue());
        existing.setCity(camp.getCity());
        existing.setCampDate(camp.getCampDate());
        existing.setContactNumber(camp.getContactNumber());
        existing.setExpectedDonors(camp.getExpectedDonors());

        return repository.save(existing);
    }

    public void deleteCamp(Long id) {
        repository.deleteById(id);
    }
}
