package br.gov.mg.betim.sistema_estagio.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class UsuarioRequestDTO {

    @NotBlank(message = "Nome é obrigatório.")
    @Size(max = 150)
    private String nome;

    @Email(message = "E-mail inválido.")
    @Size(max = 150)
    private String email;

    @NotBlank(message = "Nome de usuário é obrigatório.")
    @Size(min = 3, max = 50, message = "Usuário deve ter entre 3 e 50 caracteres.")
    private String usuario;

    @NotBlank(message = "Senha é obrigatória.")
    @Size(min = 4, max = 255, message = "Senha deve ter no mínimo 4 caracteres.")
    private String senha;

    /** master | coordenador | estagiario | usuario */
    private String tipo = "usuario";

    /** ativo | pendente | rejeitado */
    private String status = "pendente";
}
