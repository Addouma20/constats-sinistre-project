package com.example.constats.service;

import com.example.constats.model.Sinistre;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class SinistreService {

    @Autowired
    private SinistreRepository sinistreRepository;

    public List<Sinistre> findAll() {
        return sinistreRepository.findAll();
    }

    public Optional<Sinistre> findById(Long id) {
        return sinistreRepository.findById(id);
    }

    public Sinistre save(Sinistre sinistre) {
        return sinistreRepository.save(sinistre);
    }

    public void deleteById(Long id) {
        sinistreRepository.deleteById(id);
    }
}