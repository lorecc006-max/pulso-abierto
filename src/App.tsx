import { useFavoritas } from './store/favoritas';
import { Link, Route, Routes } from 'react-router-dom';
import Consulta from './pages/Consulta';
import Detalle from './pages/Detalle';
import NoEncontrada from './pages/NoEncontrada';

export default function App() {
  const cantidad = useFavoritas(estado => estado.favoritas.length);

  return (
    <>
      <header>
        <div className="contenedor encabezado">
          <p className="marca">Pulso Abierto</p>
          <span role="status">Favoritas: {cantidad}</span>
          <nav aria-label="Navegación principal">
            <Link to="/">Inicio</Link>
          </nav>
        </div>
      </header>
      <main className="contenedor">
        <Routes>
          <Route path="/" element={<Consulta />} />
          <Route path="/criptomonedas/:id" element={<Detalle />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
      <footer className="contenedor">
        <p>Fuente de datos: <a href="https://www.coingecko.com/">CoinGecko</a>.</p>
      </footer>
    </>
  );
}
