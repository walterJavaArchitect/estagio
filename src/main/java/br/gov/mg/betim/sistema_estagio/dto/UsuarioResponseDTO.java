package br.gov.mg.betim.sistema_estagio.dto;

import br.gov.mg.betim.sistema_estagio.model.Usuario;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class UsuarioResponseDTO {

    private Long id;
    private String nome;
    private String email;
    private String usuario;
    private String tipo;
    private String status;
    private LocalDateTime criadoEm;
    private LocalDateTime atualizadoEm;

    public static UsuarioResponseDTO from(Usuario u) {
        UsuarioResponseDTO dto = new UsuarioResponseDTO();
        dto.setId(u.getId());
        dto.setNome(u.getNome());
        dto.setEmail(u.getEmail());
        dto.setUsuario(u.getUsuario());
        dto.setTipo(u.getTipo());
        dto.setStatus(u.getStatus());
        dto.setCriadoEm(u.getCriadoEm());
        dto.setAtualizadoEm(u.getAtualizadoEm());
        return dto;
    }
}
