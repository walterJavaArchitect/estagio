package br.gov.mg.betim.sistema_estagio.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Data
@Entity
@Table(name = "TB_CANDIDATOS")
public class Candidato {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "CANDIDATO_SEQ")
    @SequenceGenerator(name = "CANDIDATO_SEQ", sequenceName = "SEQ_TB_CANDIDATOS", allocationSize = 1)
    @Column(name = "ID_CANDIDATO")
    private Long id;

    @Column(name = "NOME_COMPLETO", nullable = false, length = 150)
    private String nome;

    @Column(name = "CPF", nullable = false, unique = true, length = 14)
    private String cpf;

    @Column(name = "EMAIL", nullable = false, unique = true, length = 100)
    private String email;

    @Column(name = "TELEFONE", length = 15)
    private String telefone;

    @Column(name = "CURSO", nullable = false, length = 100)
    private String curso;

    @Column(name = "PERIODO_ATUAL")
    private String periodo;

    @Column(name = "DATA_INSCRICAO", updatable = false)
    private LocalDate dataInscricao = LocalDate.now();
}
