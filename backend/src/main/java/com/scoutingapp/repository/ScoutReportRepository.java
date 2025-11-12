package com.scoutingapp.repository;

import com.scoutingapp.model.ScoutReport;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ScoutReportRepository extends JpaRepository<ScoutReport, Long> {
    List<ScoutReport> findByPlayerId(Long playerId);
    List<ScoutReport> findByScoutId(Long scoutId);
    List<ScoutReport> findByPlayerIdOrderByReportDateDesc(Long playerId);
}