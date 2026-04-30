package br.gov.mg.betim.sistema_estagio.repository;

import br.gov.mg.betim.sistema_estagio.model.Candidato;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CandidatoRepository extends JpaRepository<Candidato, Long> {
}
