package br.gov.mg.betim.sistema_estagio.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "usuarios")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Size(max = 150)
    @Column(nullable = false, length = 150)
    private String nome;

    @Email
    @Size(max = 150)
    @Column(length = 150)
    private String email;

    @NotBlank
    @Size(max = 50)
    @Column(nullable = false, unique = true, length = 50)
    private String usuario;

    @NotBlank
    @Size(max = 255)
    @Column(nullable = false)
    private String senha;

    /**
     * Tipo de acesso: master | coordenador | estagiario | usuario
     */
    @Column(nullable = false, length = 20)
    @Builder.Default
    private String tipo = "usuario";

    /**
     * Status da conta: ativo | pendente | rejeitado
     */
    @Column(nullable = false, length = 20)
    @Builder.Default
    private String status = "pendente";

    @Column(name = "criado_em", updatable = false)
    private LocalDateTime criadoEm;

    @Column(name = "atualizado_em")
    private LocalDateTime atualizadoEm;

    @PrePersist
    private void prePersist() {
        criadoEm = LocalDateTime.now();
        atualizadoEm = LocalDateTime.now();
    }

    @PreUpdate
    private void preUpdate() {
        atualizadoEm = LocalDateTime.now();
    }
}
