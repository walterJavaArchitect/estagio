package br.gov.mg.betim.sistema_estagio.repository;

import br.gov.mg.betim.sistema_estagio.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    Optional<Usuario> findByUsuario(String usuario);

    Optional<Usuario> findByUsuarioAndSenha(String usuario, String senha);

    boolean existsByUsuario(String usuario);

    boolean existsByEmail(String email);

    List<Usuario> findByStatus(String status);

    List<Usuario> findByTipo(String tipo);
}
