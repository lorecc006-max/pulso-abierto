import { useState } from 'react';
import FormularioConsulta from '../components/FormularioConsulta';
import EstadoConsulta from '../components/EstadoConsulta';
import ListaCriptomonedas from '../components/ListaCriptomonedas';
import { obtenerCriptomonedas } from '../services/criptomonedas';
import type { Criptomoneda, Criterios, Estado } from '../types';

export default function Consulta() {
  const [criptomonedas, setCriptomonedas] = useState<Criptomoneda[]>([]);
  const [criterios, setCriterios] = useState<Criterios>({ texto: 'todas', seleccion: 'todas' });
  const [estado, setEstado] = useState<Estado>('inicial');

  async function consultar(nuevosCriterios: Criterios) {
    setCriterios(nuevosCriterios);
    setEstado('carga');
    setCriptomonedas([]);

    try {
      const datos = await obtenerCriptomonedas();
      setCriptomonedas(datos);
      setEstado('resultado');
    } catch {
      setEstado('error');
    }
  }

  const texto = criterios.texto.toLowerCase();
  const visibles = criptomonedas.filter(cripto =>
    (criterios.seleccion === 'todas' || cripto.id === criterios.seleccion) &&
    (texto === 'todas' || cripto.name.toLowerCase().includes(texto)
      || cripto.symbol.toLowerCase().includes(texto))); 

  return (
    <>
      <h1>Consulta de criptomonedas</h1>
      <p>Consulta el precio de Bitcoin, Ethereum y Solana en dólares estadounidenses.</p>
      <FormularioConsulta consultar={consultar} cargando={estado === 'carga'} />
      <section aria-labelledby="resultados">
        <h2 id="resultados">Resultados</h2>
        <EstadoConsulta estado={estado} cantidad={visibles.length}
          reintentar={() => consultar(criterios)} />
        {estado === 'resultado' && visibles.length > 0 && (
          <ListaCriptomonedas criptomonedas={visibles} />
        )}
      </section>
    </>
  );
}
