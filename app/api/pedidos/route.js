import sql from '@/lib/db';

// GET - Listar todos os pedidos
export async function GET() {
  try {
    const pedidos = await sql`SELECT * FROM pedidos_ajuda ORDER BY criado_em DESC`;
    return Response.json(pedidos);
  } catch (error) {
    return Response.json({ error: 'Erro ao buscar pedidos' }, { status: 500 });
  }
}

// POST - Criar novo pedido
export async function POST(request) {
  try {
    const body = await request.json();
    const { nome, telefone, tipo, descricao, localizacao } = body;

    if (!nome || !telefone || !tipo || !descricao || !localizacao) {
      return Response.json({ error: 'Todos os campos sao obrigatorios' }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO pedidos_ajuda (nome, telefone, tipo, descricao, localizacao)
      VALUES (${nome}, ${telefone}, ${tipo}, ${descricao}, ${localizacao})
      RETURNING *
    `;

    return Response.json(result[0], { status: 201 });
  } catch (error) {
    return Response.json({ error: 'Erro ao criar pedido' }, { status: 500 });
  }
}
