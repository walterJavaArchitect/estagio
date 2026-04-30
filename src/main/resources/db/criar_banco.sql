-- ============================================================
-- Script: Criar banco e tabela de usuários do portal
-- Banco:  administrativo
-- ============================================================

CREATE DATABASE IF NOT EXISTS administrativo
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE administrativo;

CREATE TABLE IF NOT EXISTS usuarios (
  id           BIGINT       NOT NULL AUTO_INCREMENT,
  nome         VARCHAR(150) NOT NULL,
  email        VARCHAR(150) NULL,
  usuario      VARCHAR(50)  NOT NULL,
  senha        VARCHAR(255) NOT NULL,
  tipo         VARCHAR(20)  NOT NULL DEFAULT 'usuario',
  status       VARCHAR(20)  NOT NULL DEFAULT 'pendente',
  criado_em    DATETIME     NULL,
  atualizado_em DATETIME    NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_usuario (usuario)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Usuário master padrão (senha: 691806)
INSERT IGNORE INTO usuarios (nome, email, usuario, senha, tipo, status, criado_em, atualizado_em)
VALUES ('Walter Admin', 'admin@betim.mg.gov.br', 'walter69', '691806', 'master', 'ativo', NOW(), NOW());

SELECT 'Banco e tabela criados com sucesso!' AS resultado;
SHOW TABLES;
SELECT * FROM usuarios;
