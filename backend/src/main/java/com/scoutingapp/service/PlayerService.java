package com.scoutingapp.service;

import com.scoutingapp.model.Player;
import com.scoutingapp.repository.PlayerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class PlayerService {
    
    @Autowired
    private PlayerRepository playerRepository;
    
    public List<Player> getAllPlayers() {
        return playerRepository.findAll();
    }
    
    public Player getPlayerById(Long id) {
        return playerRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Player not found"));
    }
    
    public List<Player> searchPlayers(String position, String club, String nationality) {
        return playerRepository.findPlayersWithFilters(position, club, nationality);
    }
    
    public Player updatePlayer(Long id, Player playerDetails) {
        Player player = getPlayerById(id);
        
        player.setDateOfBirth(playerDetails.getDateOfBirth());
        player.setPosition(playerDetails.getPosition());
        player.setClub(playerDetails.getClub());
        player.setNationality(playerDetails.getNationality());
        player.setHeight(playerDetails.getHeight());
        player.setWeight(playerDetails.getWeight());
        player.setPreferredFoot(playerDetails.getPreferredFoot());
        player.setBio(playerDetails.getBio());
        
        return playerRepository.save(player);
    }
}