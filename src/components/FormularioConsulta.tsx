import { useState } from 'react';
import type { FormEvent } from 'react';
import { z } from 'zod';
import type { Criterios } from '../types';

const esquema = z.object({
  texto: z.string().trim().min(2),
  seleccion: z.enum(['todas', 'bitcoin', 'ethereum', 'solana'])
});

type Props = {
  consultar: (criterios: Criterios) => void;
  cargando: boolean;
};

export default function FormularioConsulta({ consultar, cargando }: Props) {
  const [texto, setTexto] = useState('todas');
  const [seleccion, setSeleccion] = useState('todas');
  const [errorTexto, setErrorTexto] = useState('');
  const [errorSeleccion, setErrorSeleccion] = useState('');

  function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (cargando) return;
    setErrorTexto('');
    setErrorSeleccion('');

    const resultado = esquema.safeParse({ texto, seleccion });

    if (!resultado.success) {
      for (const error of resultado.error.issues) {
        if (error.path[0] === 'texto') {
          setErrorTexto('Ingresa al menos dos caracteres.');
        }
        if (error.path[0] === 'seleccion') {
          setErrorSeleccion('Selecciona una criptomoneda válida o todas.');
        }
      }
      return;
    }

    consultar(resultado.data);
  }

  return (
    <form onSubmit={enviar} noValidate>
      <div className="campo">
        <label htmlFor="texto">Buscar criptomoneda</label>
        <input id="texto" type="text" value={texto}
          onChange={event => setTexto(event.target.value)}
          aria-invalid={Boolean(errorTexto)} aria-describedby="ayuda-texto error-texto"
          disabled={cargando} />
        <small id="ayuda-texto">Nombre, símbolo o "todas" para ver las tres.</small>
        <p id="error-texto" className="error" role="alert">{errorTexto}</p>
      </div>
      <div className="campo">
        <label htmlFor="seleccion">Criptomonedas</label>
        <select id="seleccion" value={seleccion} onChange={event => setSeleccion(event.target.value)}
          aria-invalid={Boolean(errorSeleccion)} aria-describedby="error-seleccion" disabled={cargando}>
          <option value="">Seleccionar opción</option>
          <option value="todas">Todas</option>
          <option value="bitcoin">Bitcoin</option>
          <option value="ethereum">Ethereum</option>
          <option value="solana">Solana</option>
        </select>
        <p id="error-seleccion" className="error" role="alert">{errorSeleccion}</p>
      </div>
      <button type="submit" disabled={cargando}>{cargando ? 'Consultando...' : 'Consultar precios'}</button>
    </form>
  );
}
