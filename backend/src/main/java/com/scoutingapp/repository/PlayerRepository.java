package com.scoutingapp.repository;

import com.scoutingapp.model.Player;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PlayerRepository extends JpaRepository<Player, Long> {
    List<Player> findByPosition(String position);
    List<Player> findByClub(String club);
    List<Player> findByNationality(String nationality);
    
    @Query("SELECT p FROM Player p WHERE " +
           "(:position IS NULL OR p.position = :position) AND " +
           "(:club IS NULL OR p.club LIKE %:club%) AND " +
           "(:nationality IS NULL OR p.nationality = :nationality)")
    List<Player> findPlayersWithFilters(@Param("position") String position,
                                       @Param("club") String club,
                                       @Param("nationality") String nationality);
}