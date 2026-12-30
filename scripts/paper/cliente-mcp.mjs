// Cliente mínimo do MCP do Paper (stdio). Permite mandar JSX grande a partir de arquivos,
// sem passar pela conversa do agente. Precisa do Paper Desktop aberto.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const BINARIO = process.env.PAPER_BIN || path.join(os.homedir(), '.paper/bin/paper');

export async function abrirPaper() {
  if (!existsSync(BINARIO)) {
    throw new Error(
      `Não achei o Paper em ${BINARIO}. Instale o Paper Desktop ou defina PAPER_BIN.`,
    );
  }
  const proc = spawn(BINARIO, ['mcp'], { stdio: ['pipe', 'pipe', 'inherit'] });
  let buffer = '';
  let id = 0;
  const pendentes = new Map();
  proc.stdout.on('data', (dados) => {
    buffer += dados;
    let i;
    while ((i = buffer.indexOf('\n')) >= 0) {
      const linha = buffer.slice(0, i);
      buffer = buffer.slice(i + 1);
      if (!linha.trim()) continue;
      const msg = JSON.parse(linha);
      if (msg.id !== undefined && pendentes.has(msg.id)) {
        pendentes.get(msg.id)(msg);
        pendentes.delete(msg.id);
      }
    }
  });
  const enviar = (method, params) =>
    new Promise((resolver) => {
      const meu = ++id;
      pendentes.set(meu, resolver);
      proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: meu, method, params }) + '\n');
    });

  await enviar('initialize', {
    protocolVersion: '2025-06-18',
    capabilities: {},
    clientInfo: { name: 'manocchio-scripts', version: '1.0.0' },
  });
  proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n');

  return {
    // Chama uma ferramenta. Devolve o último bloco de texto já como JSON (quando for JSON)
    // e a imagem em base64, se houver.
    async chamar(ferramenta, args) {
      const r = await enviar('tools/call', { name: ferramenta, arguments: args });
      if (r.error) throw new Error(`${ferramenta}: ${JSON.stringify(r.error)}`);
      const conteudo = r.result?.content || [];
      const textos = conteudo.filter((c) => c.type === 'text').map((c) => c.text);
      if (r.result?.isError) throw new Error(`${ferramenta}: ${textos.join('\n')}`);
      const ultimo = textos.join('\n').trim().split('\n').pop() || '';
      let json = null;
      try {
        json = JSON.parse(ultimo);
      } catch {
        json = null;
      }
      const imagem = conteudo.find((c) => c.type === 'image');
      return { texto: textos.join('\n'), json, imagem: imagem?.data || null };
    },
    fechar() {
      proc.kill();
    },
  };
}
