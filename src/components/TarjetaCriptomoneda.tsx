import { formatearPrecio } from '../formatearPrecio';
import BotonFavorita from './BotonFavorita';
import { Link } from 'react-router-dom';
import type { Criptomoneda } from '../types';

type Props = {
  cripto: Criptomoneda;
};

export default function TarjetaCriptomoneda({ cripto }: Props) {
  return (
    <article className="tarjeta">
      <div className="titulo-cripto">
        <h3>{cripto.name} ({cripto.symbol.toUpperCase()})</h3>
      </div>
      <p>Precio: {formatearPrecio(cripto.precio)}</p>
      <div className="acciones">
        <Link to={`/criptomonedas/${cripto.id}`} aria-label={`Ver detalle de ${cripto.name}`}>Ver detalle</Link>
        <BotonFavorita cripto={cripto} />
      </div>
    </article>
  );
}
