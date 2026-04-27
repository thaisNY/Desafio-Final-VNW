-- Tabela para gerenciar pedidos de ajuda em situações de enchente
CREATE TABLE IF NOT EXISTS pedidos_ajuda (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  telefone VARCHAR(20) NOT NULL,
  tipo VARCHAR(50) NOT NULL CHECK (tipo IN ('precisa_ajuda', 'pode_ajudar')),
  descricao TEXT NOT NULL,
  localizacao VARCHAR(255) NOT NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
