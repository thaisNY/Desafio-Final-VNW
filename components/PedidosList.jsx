'use client';

import { Pencil, Trash2, Phone, MapPin } from 'lucide-react';

/**
 * Lista os pedidos de ajuda cadastrados.
 * Recebe os dados ja filtrados do componente pai pra manter a logica de filtragem centralizada.
 */
export default function PedidosList({ pedidos, onEditar, onDeletar, carregando }) {
  if (carregando) {
    return (
      <div className="flex items-center justify-center py-14">
        <div className="animate-spin rounded-full h-7 w-7 border-2 border-sky-600 border-t-transparent"></div>
      </div>
    );
  }

  if (pedidos.length === 0) {
    return (
      <div className="text-center py-14 text-muted-foreground">
        <p>Nenhum pedido encontrado.</p>
        <p className="text-sm mt-1">Cadastre um novo pedido ao lado.</p>
      </div>
    );
  }

  // Formata data no padrao brasileiro
  const formatarData = (dataISO) => {
    return new Date(dataISO).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-3">
      {pedidos.map((pedido) => {
        const precisaAjuda = pedido.tipo === 'precisa_ajuda';
        
        return (
          <div
            key={pedido.id}
            className="bg-card rounded-xl border border-border/60 p-4 md:p-5 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 space-y-2.5">
                <div className="flex items-center gap-2">
                  {/* Badge com cores mais vivas pra diferenciar bem os tipos */}
                  <span
                    className={`inline-block px-2.5 py-1 text-xs font-semibold rounded-full ${
                      precisaAjuda
                        ? 'bg-rose-100 text-rose-700 border border-rose-200'
                        : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                    }`}
                  >
                    {precisaAjuda ? 'Precisa de Ajuda' : 'Pode Ajudar'}
                  </span>
                </div>
                
                <h3 className="text-base font-semibold text-foreground leading-snug">{pedido.nome}</h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed">{pedido.descricao}</p>
                
                {/* TODO: transformar telefone em link clicavel (tel:) */}
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" />
                    {pedido.telefone}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {pedido.localizacao}
                  </span>
                </div>
                
                <p className="text-xs text-muted-foreground/70 pt-1">
                  Cadastrado em {formatarData(pedido.criado_em)}
                </p>
              </div>
              
              {/* Botoes de acao */}
              <div className="flex flex-col gap-1.5">
                <button
                  onClick={() => onEditar(pedido)}
                  className="p-2 rounded-lg hover:bg-sky-50 transition-colors text-muted-foreground hover:text-sky-600"
                  aria-label="Editar pedido"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onDeletar(pedido.id)}
                  className="p-2 rounded-lg hover:bg-rose-50 transition-colors text-muted-foreground hover:text-rose-600"
                  aria-label="Remover pedido"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
