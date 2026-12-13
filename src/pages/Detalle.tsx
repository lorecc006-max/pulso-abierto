import { formatearPrecio } from '../formatearPrecio';
import BotonFavorita from '../components/BotonFavorita';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import EstadoConsulta from '../components/EstadoConsulta';
import { ids, obtenerCriptomonedas } from '../services/criptomonedas';
import type { Criptomoneda, Estado } from '../types';

export default function Detalle() {
  const { id } = useParams();
  const [cripto, setCripto] = useState<Criptomoneda | null>(null);
  const [estado, setEstado] = useState<Estado>('carga');
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    if (!id || !ids.includes(id)) return;

    let vigente = true;
    setEstado('carga');
    setCripto(null);

    obtenerCriptomonedas()
      .then(datos => {
        if (vigente) {
          setCripto(datos.find(item => item.id === id) || null);
          setEstado('resultado');
        }
      })
      .catch(() => {
        if (vigente) setEstado('error');
      });

    return () => { vigente = false; };
  }, [id, intento]);

  return (
    <>
      <h1>Detalle de criptomoneda</h1>
      <p><Link to="/">Volver a la consulta</Link></p>
      {(!id || !ids.includes(id)) ? (
        <p role="status">La criptomoneda solicitada no existe en esta aplicación.</p>
      ) : (
        <>
          {(estado === 'carga' || estado === 'error') && (
            <EstadoConsulta estado={estado} cantidad={0}
              reintentar={() => setIntento(anterior => anterior + 1)} />
          )}
          {estado === 'resultado' && !cripto && <p role="status">No se encontró la criptomoneda solicitada.</p>}
          {estado === 'resultado' && cripto && cripto.id === id && (
            <article className="tarjeta detalle">
              <div className="titulo-cripto">
                <h2>{cripto.name} ({cripto.symbol.toUpperCase()})</h2>
              </div>
              <p>Precio actual: {formatearPrecio(cripto.precio)}</p>
              <p>Identificador: {cripto.id}</p>
              <p>Moneda de cotización: dólar estadounidense (USD).</p>
              <p>Fuente: CoinGecko.</p>
              <BotonFavorita cripto={cripto} />
            </article>
          )}
        </>
      )}
    </>
  );
}
