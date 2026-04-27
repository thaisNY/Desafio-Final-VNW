'use client';

import { useState, useEffect } from 'react';

/**
 * Formulario principal para cadastro e edicao de pedidos de ajuda.
 * Optei por manter um estado unico (formData) ao inves de multiplos useState
 * pra facilitar o reset do form e evitar re-renders desnecessarios.
 */
export default function PedidoForm({ pedidoParaEditar, onSalvar, onCancelar }) {
  const estadoInicial = {
    nome: '',
    telefone: '',
    tipo: 'precisa_ajuda',
    descricao: '',
    localizacao: ''
  };

  const [dadosFormulario, setDadosFormulario] = useState(estadoInicial);
  const [enviando, setEnviando] = useState(false);

  // Preenche o form quando recebe um pedido para edicao
  useEffect(() => {
    if (pedidoParaEditar) {
      setDadosFormulario({
        nome: pedidoParaEditar.nome,
        telefone: pedidoParaEditar.telefone,
        tipo: pedidoParaEditar.tipo,
        descricao: pedidoParaEditar.descricao,
        localizacao: pedidoParaEditar.localizacao
      });
    }
  }, [pedidoParaEditar]);

  const atualizarCampo = (e) => {
    const { name, value } = e.target;
    setDadosFormulario(prev => ({ ...prev, [name]: value }));
  };

  // TODO: adicionar validacao de telefone com mascara
  // TODO: implementar feedback visual de erro pro usuario
  const salvarPedido = async (e) => {
    e.preventDefault();
    setEnviando(true);

    try {
      const endpoint = pedidoParaEditar 
        ? `/api/pedidos/${pedidoParaEditar.id}` 
        : '/api/pedidos';
      
      const metodo = pedidoParaEditar ? 'PUT' : 'POST';

      const resposta = await fetch(endpoint, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dadosFormulario)
      });

      if (resposta.ok) {
        setDadosFormulario(estadoInicial);
        onSalvar();
      }
    } catch (erro) {
      // Por enquanto so loga, mas ideal seria mostrar um toast pro usuario
      console.error('Falha ao salvar pedido:', erro);
    } finally {
      setEnviando(false);
    }
  };

  const modoEdicao = Boolean(pedidoParaEditar);

  return (
    <form onSubmit={salvarPedido} className="bg-card rounded-xl border border-border/60 p-5 md:p-7 space-y-5 shadow-sm">
      <h2 className="text-xl font-semibold text-foreground tracking-tight">
        {modoEdicao ? 'Editar Pedido' : 'Novo Pedido'}
      </h2>

      <div className="space-y-1.5">
        <label htmlFor="nome" className="block text-sm font-medium text-foreground/90">
          Nome
        </label>
        <input
          type="text"
          id="nome"
          name="nome"
          value={dadosFormulario.nome}
          onChange={atualizarCampo}
          required
          className="w-full px-3.5 py-2.5 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-sky-500/40 focus:border-sky-500 transition-colors"
          placeholder="Seu nome completo"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="telefone" className="block text-sm font-medium text-foreground/90">
          Telefone
        </label>
        <input
          type="tel"
          id="telefone"
          name="telefone"
          value={dadosFormulario.telefone}
          onChange={atualizarCampo}
          required
          className="w-full px-3.5 py-2.5 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-sky-500/40 focus:border-sky-500 transition-colors"
          placeholder="(00) 00000-0000"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="tipo" className="block text-sm font-medium text-foreground/90">
          Tipo
        </label>
        <select
          id="tipo"
          name="tipo"
          value={dadosFormulario.tipo}
          onChange={atualizarCampo}
          className="w-full px-3.5 py-2.5 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-sky-500/40 focus:border-sky-500 transition-colors"
        >
          <option value="precisa_ajuda">Preciso de Ajuda</option>
          <option value="pode_ajudar">Posso Ajudar</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="localizacao" className="block text-sm font-medium text-foreground/90">
          Localizacao
        </label>
        <input
          type="text"
          id="localizacao"
          name="localizacao"
          value={dadosFormulario.localizacao}
          onChange={atualizarCampo}
          required
          className="w-full px-3.5 py-2.5 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-sky-500/40 focus:border-sky-500 transition-colors"
          placeholder="Bairro, cidade ou endereco"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="descricao" className="block text-sm font-medium text-foreground/90">
          Descricao
        </label>
        <textarea
          id="descricao"
          name="descricao"
          value={dadosFormulario.descricao}
          onChange={atualizarCampo}
          required
          rows={4}
          className="w-full px-3.5 py-2.5 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-sky-500/40 focus:border-sky-500 transition-colors resize-none"
          placeholder="Descreva sua situacao ou como pode ajudar"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={enviando}
          className="flex-1 bg-sky-600 text-white py-2.5 px-5 rounded-lg font-medium hover:bg-sky-700 active:bg-sky-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {enviando ? 'Salvando...' : modoEdicao ? 'Atualizar' : 'Cadastrar'}
        </button>
        {modoEdicao && (
          <button
            type="button"
            onClick={onCancelar}
            className="px-5 py-2.5 rounded-lg border border-border text-foreground/80 hover:bg-muted/50 active:bg-muted transition-colors"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
