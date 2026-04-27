'use client';

import { useState, useEffect, useCallback } from 'react';
import PedidoForm from '@/components/PedidoForm';
import PedidosList from '@/components/PedidosList';
import { Droplets } from 'lucide-react';

/**
 * Pagina principal do Mural de Ajuda.
 * Centraliza o estado dos pedidos e repassa pros componentes filhos.
 * A filtragem acontece aqui pra evitar prop drilling desnecessario.
 */
export default function Home() {
  const [listaPedidos, setListaPedidos] = useState([]);
  const [pedidoEmEdicao, setPedidoEmEdicao] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [filtroAtivo, setFiltroAtivo] = useState('todos');

  // Busca todos os pedidos da API
  const buscarPedidos = useCallback(async () => {
    setCarregando(true);
    try {
      const resposta = await fetch('/api/pedidos');
      const dados = await resposta.json();
      setListaPedidos(dados);
    } catch (erro) {
      // TODO: implementar tratamento de erro visual pro usuario
      console.error('Erro ao buscar pedidos:', erro);
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    buscarPedidos();
  }, [buscarPedidos]);

  // Callback chamado apos salvar/atualizar um pedido
  const aoSalvarPedido = () => {
    setPedidoEmEdicao(null);
    buscarPedidos();
  };

  const iniciarEdicao = (pedido) => {
    setPedidoEmEdicao(pedido);
    // Scroll suave pro topo pra mostrar o form de edicao
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelarEdicao = () => {
    setPedidoEmEdicao(null);
  };

  const removerPedido = async (id) => {
    // Confirmacao simples, poderia ser um modal mais bonito no futuro
    if (!confirm('Tem certeza que deseja remover este pedido?')) return;

    try {
      const resposta = await fetch(`/api/pedidos/${id}`, {
        method: 'DELETE'
      });

      if (resposta.ok) {
        buscarPedidos();
      }
    } catch (erro) {
      console.error('Erro ao remover:', erro);
    }
  };

  // Aplica o filtro selecionado
  const pedidosFiltrados = listaPedidos.filter(pedido => {
    if (filtroAtivo === 'todos') return true;
    return pedido.tipo === filtroAtivo;
  });

  // Contadores pra exibir nos botoes de filtro
  const estatisticas = {
    total: listaPedidos.length,
    precisaAjuda: listaPedidos.filter(p => p.tipo === 'precisa_ajuda').length,
    podeAjudar: listaPedidos.filter(p => p.tipo === 'pode_ajudar').length
  };

  return (
    <main className="min-h-screen py-8 md:py-12 px-4">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Header com branding simples */}
        <header className="text-center space-y-3">
          <div className="flex items-center justify-center gap-2.5">
            <Droplets className="w-8 h-8 text-sky-600" />
            <h1 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight text-balance">
              Rede de Ajuda - Enchentes
            </h1>
          </div>
          <p className="text-muted-foreground text-pretty max-w-lg mx-auto">
            Conectando quem precisa de ajuda com quem pode ajudar em situacoes de enchente
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Coluna do formulario */}
          <div>
            <PedidoForm
              pedidoParaEditar={pedidoEmEdicao}
              onSalvar={aoSalvarPedido}
              onCancelar={cancelarEdicao}
            />
          </div>

          {/* Coluna da lista */}
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg md:text-xl font-semibold text-foreground">
                Pedidos Cadastrados
              </h2>
              <span className="text-sm text-muted-foreground tabular-nums">
                {estatisticas.total} {estatisticas.total === 1 ? 'registro' : 'registros'}
              </span>
            </div>

            {/* Botoes de filtro */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFiltroAtivo('todos')}
                className={`px-3.5 py-1.5 text-sm rounded-full font-medium transition-colors ${
                  filtroAtivo === 'todos'
                    ? 'bg-slate-800 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Todos ({estatisticas.total})
              </button>
              <button
                onClick={() => setFiltroAtivo('precisa_ajuda')}
                className={`px-3.5 py-1.5 text-sm rounded-full font-medium transition-colors ${
                  filtroAtivo === 'precisa_ajuda'
                    ? 'bg-rose-600 text-white'
                    : 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                }`}
              >
                Precisam ({estatisticas.precisaAjuda})
              </button>
              <button
                onClick={() => setFiltroAtivo('pode_ajudar')}
                className={`px-3.5 py-1.5 text-sm rounded-full font-medium transition-colors ${
                  filtroAtivo === 'pode_ajudar'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                }`}
              >
                Podem Ajudar ({estatisticas.podeAjudar})
              </button>
            </div>

            <PedidosList
              pedidos={pedidosFiltrados}
              onEditar={iniciarEdicao}
              onDeletar={removerPedido}
              carregando={carregando}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
