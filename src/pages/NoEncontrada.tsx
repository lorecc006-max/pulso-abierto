import { Link } from 'react-router-dom';

export default function NoEncontrada() {
  return (
    <>
      <h1>Página no encontrada</h1>
      <p>La dirección solicitada no existe.</p>
      <Link to="/">Volver al inicio</Link>
    </>
  );
}
