import type { Estado } from '../types';

type Props = {
  estado: Estado;
  cantidad: number;
  reintentar: () => void;
};

export default function EstadoConsulta({ estado, cantidad, reintentar }: Props) {
  return (
    <div className="estado">
      <p role="status">
        {estado === 'inicial' && 'Realiza una consulta para ver las criptomonedas.'}
        {estado === 'carga' && 'Cargando datos...'}
        {estado === 'resultado' && cantidad === 0 && 'No se encontraron resultados.'}
        {estado === 'resultado' && cantidad > 0 && `Resultados: ${cantidad}`}
      </p>
      {estado === 'error' && (
        <>
          <p className="error" role="alert">No se pudieron obtener los datos. Intenta nuevamente.</p>
          <button type="button" onClick={reintentar}>Reintentar</button>
        </>
      )}
    </div>
  );
}
