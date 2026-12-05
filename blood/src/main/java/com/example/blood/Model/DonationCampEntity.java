
package com.example.blood.Model;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "donation_camps")
public class DonationCampEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long campId;

    @Column(name = "camp_name")
    private String campName;

    @Column(name = "organizer_name")
    private String organizerName;

    private String venue;

    private String city;

    private LocalDate campDate;

    private String contactNumber;

    private Integer expectedDonors;

    public Long getCampId() {
        return campId;
    }

    public void setCampId(Long campId) {
        this.campId = campId;
    }

    public String getCampName() {
        return campName;
    }

    public void setCampName(String campName) {
        this.campName = campName;
    }

    public String getOrganizerName() {
        return organizerName;
    }

    public void setOrganizerName(String organizerName) {
        this.organizerName = organizerName;
    }

    public String getVenue() {
        return venue;
    }

    public void setVenue(String venue) {
        this.venue = venue;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public LocalDate getCampDate() {
        return campDate;
    }

    public void setCampDate(LocalDate campDate) {
        this.campDate = campDate;
    }

    public String getContactNumber() {
        return contactNumber;
    }

    public void setContactNumber(String contactNumber) {
        this.contactNumber = contactNumber;
    }

    public Integer getExpectedDonors() {
        return expectedDonors;
    }

    public void setExpectedDonors(Integer expectedDonors) {
        this.expectedDonors = expectedDonors;
    }
}
