
package com.example.blood.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.blood.DAO.DonationCampDao;
import com.example.blood.Model.DonationCampEntity;

@Service
public class DonationCampService {

    private DonationCampDao dao;

    public DonationCampService(DonationCampDao dao) {
        this.dao = dao;
    }

    public DonationCampEntity addCamp(DonationCampEntity camp) {
        return dao.addCamp(camp);
    }

    public List<DonationCampEntity> displayAll() {
        return dao.displayAll();
    }

    public DonationCampEntity getCampById(Long id) {
        return dao.getCampById(id);
    }

    public DonationCampEntity updateCamp(Long id, DonationCampEntity camp) {
        return dao.updateCamp(id, camp);
    }

    public void deleteCamp(Long id) {
        dao.deleteCamp(id);
    }
}
