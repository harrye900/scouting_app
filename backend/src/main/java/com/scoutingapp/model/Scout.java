package com.scoutingapp.model;

import jakarta.persistence.*;
import java.util.List;

@Entity
@DiscriminatorValue("SCOUT")
public class Scout extends User {
    private String organization;
    private String licenseNumber;
    private Integer experienceYears;
    private String specialization; // youth, professional, specific positions
    private String region; // geographical area of operation
    
    @OneToMany(mappedBy = "scout", cascade = CascadeType.ALL)
    private List<ScoutReport> reports;
    
    // Constructors
    public Scout() {}
    
    public Scout(String username, String email, String password, String firstName, String lastName) {
        super(username, email, password, firstName, lastName);
    }
    
    // Getters and Setters
    public String getOrganization() { return organization; }
    public void setOrganization(String organization) { this.organization = organization; }
    
    public String getLicenseNumber() { return licenseNumber; }
    public void setLicenseNumber(String licenseNumber) { this.licenseNumber = licenseNumber; }
    
    public Integer getExperienceYears() { return experienceYears; }
    public void setExperienceYears(Integer experienceYears) { this.experienceYears = experienceYears; }
    
    public String getSpecialization() { return specialization; }
    public void setSpecialization(String specialization) { this.specialization = specialization; }
    
    public String getRegion() { return region; }
    public void setRegion(String region) { this.region = region; }
    
    public List<ScoutReport> getReports() { return reports; }
    public void setReports(List<ScoutReport> reports) { this.reports = reports; }
}