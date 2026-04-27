import sql from '@/lib/db';

// GET - Buscar pedido por ID
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const result = await sql`SELECT * FROM pedidos_ajuda WHERE id = ${id}`;
    
    if (result.length === 0) {
      return Response.json({ error: 'Pedido nao encontrado' }, { status: 404 });
    }
    
    return Response.json(result[0]);
  } catch (error) {
    return Response.json({ error: 'Erro ao buscar pedido' }, { status: 500 });
  }
}

// PUT - Atualizar pedido
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { nome, telefone, tipo, descricao, localizacao } = body;

    if (!nome || !telefone || !tipo || !descricao || !localizacao) {
      return Response.json({ error: 'Todos os campos sao obrigatorios' }, { status: 400 });
    }

    const result = await sql`
      UPDATE pedidos_ajuda 
      SET nome = ${nome}, telefone = ${telefone}, tipo = ${tipo}, descricao = ${descricao}, localizacao = ${localizacao}
      WHERE id = ${id}
      RETURNING *
    `;

    if (result.length === 0) {
      return Response.json({ error: 'Pedido nao encontrado' }, { status: 404 });
    }

    return Response.json(result[0]);
  } catch (error) {
    return Response.json({ error: 'Erro ao atualizar pedido' }, { status: 500 });
  }
}

// DELETE - Remover pedido
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const result = await sql`DELETE FROM pedidos_ajuda WHERE id = ${id} RETURNING *`;
    
    if (result.length === 0) {
      return Response.json({ error: 'Pedido nao encontrado' }, { status: 404 });
    }
    
    return Response.json({ message: 'Pedido removido com sucesso' });
  } catch (error) {
    return Response.json({ error: 'Erro ao remover pedido' }, { status: 500 });
  }
}
