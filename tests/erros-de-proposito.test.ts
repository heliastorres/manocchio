// Arquivo temporário: erros de propósito para conferir que o CI barra o PR.
import { describe, expect, it, vi } from 'vitest';

const variavelNaoUsada = 42;

describe('erros de propósito', () => {
  it('usa um mock', () => {
    const falso = vi.fn(() => 1);
    expect(falso()).toBe(1);
  });

  it('tem um expect que nunca é executado', () => {
    const vazia: number[] = [];
    vazia.forEach((n) => expect(n).toBe(1));
  });
});
