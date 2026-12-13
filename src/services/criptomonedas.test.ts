import { afterEach, expect, test, vi } from 'vitest';
import { obtenerCriptomonedas } from './criptomonedas';

afterEach(() => {
  vi.unstubAllGlobals();
});

test('transforma precios válidos y omite registros sin cotización', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ solana: { usd: 95 }, bitcoin: {} })
  }));
  expect(await obtenerCriptomonedas()).toEqual([
    { id: 'solana', name: 'Solana', symbol: 'SOL', precio: 95 }
  ]);
});

test('rechaza una respuesta HTTP con ok falso', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }));
  await expect(obtenerCriptomonedas()).rejects.toThrow('No se pudieron obtener las criptomonedas.');
});

test('rechaza una lista en lugar del objeto de precios', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => [] }));
  await expect(obtenerCriptomonedas()).rejects.toThrow('Respuesta de precios inválida.');
});
