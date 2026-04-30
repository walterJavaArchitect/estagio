package br.gov.mg.betim.sistema_estagio.controller;

import br.gov.mg.betim.sistema_estagio.model.Candidato;
import br.gov.mg.betim.sistema_estagio.repository.CandidatoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/candidatos")
@CrossOrigin(origins = "http://localhost:3000")
public class CandidatoController {

    @Autowired
    private CandidatoRepository candidatoRepository;

    @GetMapping
    public ResponseEntity<List<Candidato>> listarTodos() {
        return ResponseEntity.ok(candidatoRepository.findAll());
    }

    @PostMapping
    public ResponseEntity<Candidato> criarInscricao(@RequestBody Candidato candidato) {
        Candidato salvo = candidatoRepository.save(candidato);
        return ResponseEntity.status(201).body(salvo);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Candidato> buscarPorId(@PathVariable Long id) {
        return candidatoRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
