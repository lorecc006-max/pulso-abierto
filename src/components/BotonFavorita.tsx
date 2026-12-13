import { useFavoritas } from '../store/favoritas';
import type { Criptomoneda } from '../types';

export default function BotonFavorita({ cripto }: { cripto: Criptomoneda }) {
  const marcada = useFavoritas(estado => estado.favoritas.includes(cripto.id));
  const cambiar = useFavoritas(estado => estado.cambiarFavorita);
  const accion = marcada ? 'Quitar favorita' : 'Marcar favorita';

  return (
    <button type="button" aria-pressed={marcada}
      aria-label={accion + ' · ' + cripto.name} onClick={() => cambiar(cripto.id)}>
      {accion}
    </button>
  );
}
