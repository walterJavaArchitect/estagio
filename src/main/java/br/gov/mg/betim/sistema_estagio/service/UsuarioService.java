package br.gov.mg.betim.sistema_estagio.service;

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

    public List<Usuario> listarTodos() {
        return repository.findAll();
    }

    public List<Usuario> listarPorStatus(String status) {
        return repository.findByStatus(status);
    }

    public Optional<Usuario> buscarPorId(Long id) {
        return repository.findById(id);
    }

    public Optional<Usuario> buscarPorUsuario(String usuario) {
        return repository.findByUsuario(usuario);
    }

    @Transactional
    public Usuario criar(Usuario usuario) {
        if (repository.existsByUsuario(usuario.getUsuario())) {
            throw new IllegalArgumentException("Nome de usuário já está em uso.");
        }
        if (usuario.getEmail() != null && !usuario.getEmail().isBlank()
                && repository.existsByEmail(usuario.getEmail())) {
            throw new IllegalArgumentException("E-mail já está em uso.");
        }
        return repository.save(usuario);
    }

    @Transactional
    public Usuario atualizar(Long id, Usuario dados) {
        Usuario existente = repository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Usuário não encontrado."));
        existente.setNome(dados.getNome());
        existente.setEmail(dados.getEmail());
        existente.setTipo(dados.getTipo());
        existente.setStatus(dados.getStatus());
        if (dados.getSenha() != null && !dados.getSenha().isBlank()) {
            existente.setSenha(dados.getSenha());
        }
        return repository.save(existente);
    }

    @Transactional
    public void excluir(Long id) {
        if (!repository.existsById(id)) {
            throw new IllegalArgumentException("Usuário não encontrado.");
        }
        repository.deleteById(id);
    }

    @Transactional
    public Usuario alterarStatus(Long id, String status) {
        Usuario usuario = repository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Usuário não encontrado."));
        usuario.setStatus(status);
        return repository.save(usuario);
    }

    @Transactional
    public Usuario alterarTipo(Long id, String tipo) {
        Usuario usuario = repository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Usuário não encontrado."));
        usuario.setTipo(tipo);
        return repository.save(usuario);
    }

    public Optional<Usuario> autenticar(String usuario, String senha) {
        return repository.findByUsuarioAndSenha(usuario, senha)
                .filter(u -> "ativo".equals(u.getStatus()));
    }
}
