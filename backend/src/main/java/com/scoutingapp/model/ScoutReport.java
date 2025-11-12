package com.scoutingapp.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "scout_reports")
public class ScoutReport {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "scout_id")
    private Scout scout;
    
    @ManyToOne
    @JoinColumn(name = "player_id")
    private Player player;
    
    private Integer technicalSkills; // 1-10 rating
    private Integer physicalAttributes; // 1-10 rating
    private Integer mentalStrength; // 1-10 rating
    private Integer gameIntelligence; // 1-10 rating
    private Integer overallRating; // 1-10 rating
    
    @Column(length = 1000)
    private String strengths;
    
    @Column(length = 1000)
    private String weaknesses;
    
    @Column(length = 2000)
    private String detailedNotes;
    
    private String matchContext; // friendly, league, tournament
    private LocalDateTime reportDate = LocalDateTime.now();
    
    // Constructors
    public ScoutReport() {}
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Scout getScout() { return scout; }
    public void setScout(Scout scout) { this.scout = scout; }
    
    public Player getPlayer() { return player; }
    public void setPlayer(Player player) { this.player = player; }
    
    public Integer getTechnicalSkills() { return technicalSkills; }
    public void setTechnicalSkills(Integer technicalSkills) { this.technicalSkills = technicalSkills; }
    
    public Integer getPhysicalAttributes() { return physicalAttributes; }
    public void setPhysicalAttributes(Integer physicalAttributes) { this.physicalAttributes = physicalAttributes; }
    
    public Integer getMentalStrength() { return mentalStrength; }
    public void setMentalStrength(Integer mentalStrength) { this.mentalStrength = mentalStrength; }
    
    public Integer getGameIntelligence() { return gameIntelligence; }
    public void setGameIntelligence(Integer gameIntelligence) { this.gameIntelligence = gameIntelligence; }
    
    public Integer getOverallRating() { return overallRating; }
    public void setOverallRating(Integer overallRating) { this.overallRating = overallRating; }
    
    public String getStrengths() { return strengths; }
    public void setStrengths(String strengths) { this.strengths = strengths; }
    
    public String getWeaknesses() { return weaknesses; }
    public void setWeaknesses(String weaknesses) { this.weaknesses = weaknesses; }
    
    public String getDetailedNotes() { return detailedNotes; }
    public void setDetailedNotes(String detailedNotes) { this.detailedNotes = detailedNotes; }
    
    public String getMatchContext() { return matchContext; }
    public void setMatchContext(String matchContext) { this.matchContext = matchContext; }
    
    public LocalDateTime getReportDate() { return reportDate; }
    public void setReportDate(LocalDateTime reportDate) { this.reportDate = reportDate; }
}