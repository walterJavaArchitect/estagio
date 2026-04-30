package br.gov.mg.betim.sistema_estagio.service;

import br.gov.mg.betim.sistema_estagio.dto.UsuarioRequestDTO;
import br.gov.mg.betim.sistema_estagio.dto.UsuarioResponseDTO;
import br.gov.mg.betim.sistema_estagio.model.Usuario;
import br.gov.mg.betim.sistema_estagio.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UsuarioService {

    private final UsuarioRepository repository;

    public List<UsuarioResponseDTO> listarTodos() {
        return repository.findAll().stream()
                .map(UsuarioResponseDTO::from)
                .toList();
    }

    public List<UsuarioResponseDTO> listarPorStatus(String status) {
        return repository.findByStatus(status).stream()
                .map(UsuarioResponseDTO::from)
                .toList();
    }

    public Optional<UsuarioResponseDTO> buscarPorId(Long id) {
        return repository.findById(id).map(UsuarioResponseDTO::from);
    }

    public Optional<UsuarioResponseDTO> buscarPorUsuario(String usuario) {
        return repository.findByUsuario(usuario).map(UsuarioResponseDTO::from);
    }

    @Transactional
    public UsuarioResponseDTO criar(UsuarioRequestDTO dto) {
        if (repository.existsByUsuario(dto.getUsuario())) {
            throw new IllegalArgumentException("Nome de usuário já está em uso.");
        }
        if (dto.getEmail() != null && !dto.getEmail().isBlank()
                && repository.existsByEmail(dto.getEmail())) {
            throw new IllegalArgumentException("E-mail já está em uso.");
        }
        Usuario usuario = Usuario.builder()
                .nome(dto.getNome())
                .email(dto.getEmail())
                .usuario(dto.getUsuario())
                .senha(dto.getSenha())
                .tipo(dto.getTipo() != null ? dto.getTipo() : "usuario")
                .status(dto.getStatus() != null ? dto.getStatus() : "pendente")
                .build();
        return UsuarioResponseDTO.from(repository.save(usuario));
    }

    @Transactional
    public UsuarioResponseDTO atualizar(Long id, UsuarioRequestDTO dto) {
        Usuario existente = repository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Usuário não encontrado."));
        existente.setNome(dto.getNome());
        existente.setEmail(dto.getEmail());
        existente.setTipo(dto.getTipo());
        existente.setStatus(dto.getStatus());
        if (dto.getSenha() != null && !dto.getSenha().isBlank()) {
            existente.setSenha(dto.getSenha());
        }
        return UsuarioResponseDTO.from(repository.save(existente));
    }

    @Transactional
    public void excluir(Long id) {
        if (!repository.existsById(id)) {
            throw new IllegalArgumentException("Usuário não encontrado.");
        }
        repository.deleteById(id);
    }

    @Transactional
    public UsuarioResponseDTO alterarStatus(Long id, String status) {
        Usuario usuario = repository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Usuário não encontrado."));
        usuario.setStatus(status);
        return UsuarioResponseDTO.from(repository.save(usuario));
    }

    @Transactional
    public UsuarioResponseDTO alterarTipo(Long id, String tipo) {
        Usuario usuario = repository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Usuário não encontrado."));
        usuario.setTipo(tipo);
        return UsuarioResponseDTO.from(repository.save(usuario));
    }

    public Optional<UsuarioResponseDTO> autenticar(String usuario, String senha) {
        return repository.findByUsuarioAndSenha(usuario, senha)
                .filter(u -> "ativo".equals(u.getStatus()))
                .map(UsuarioResponseDTO::from);
    }
}
