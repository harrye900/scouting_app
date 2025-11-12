package com.scoutingapp.repository;

import com.scoutingapp.model.Scout;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ScoutRepository extends JpaRepository<Scout, Long> {
    List<Scout> findByOrganization(String organization);
    List<Scout> findByRegion(String region);
    List<Scout> findBySpecialization(String specialization);
}