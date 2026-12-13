export type Estado = 'inicial' | 'carga' | 'resultado' | 'error';

export type CoinId = 'bitcoin' | 'ethereum' | 'solana';
export type Seleccion = 'todas' | CoinId;

export type Criterios = {
  texto: string;
  seleccion: Seleccion;
};

export type PriceResponse = Partial<Record<CoinId, { usd: number }>>;

export type Criptomoneda = {
  id: CoinId;
  name: string;
  symbol: string;
  precio: number;
};
