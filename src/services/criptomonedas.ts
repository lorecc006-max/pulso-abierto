import type { CoinId, Criptomoneda, PriceResponse } from '../types';

const nombres: { id: CoinId; name: string; symbol: string }[] = [
  { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC' },
  { id: 'ethereum', name: 'Ethereum', symbol: 'ETH' },
  { id: 'solana', name: 'Solana', symbol: 'SOL' }
];

export const ids: string[] = nombres.map(cripto => cripto.id);

export async function obtenerCriptomonedas(): Promise<Criptomoneda[]> {
  const url = `https://api.coingecko.com/api/v3/simple/price?ids=${ids.join(',')}&vs_currencies=usd`;
  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error('No se pudieron obtener las criptomonedas.');
  }

  const datos: PriceResponse = await respuesta.json();
  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) {
    throw new Error('Respuesta de precios inválida.');
  }

  const resultado: Criptomoneda[] = [];

  for (const cripto of nombres) {
    const precio = datos[cripto.id]?.usd;
    if (typeof precio === 'number') {
      resultado.push({ ...cripto, precio });
    }
  }

  return resultado;
}
