import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { useFavoritas } from './store/favoritas';

const precios = { bitcoin: { usd: 50000 } };

afterEach(() => {
  cleanup();
  useFavoritas.setState({ favoritas: [] });
  localStorage.clear();
  vi.unstubAllGlobals();
});

async function consultar(datos = {}, errorInicial = false) {
  const solicitud = vi.fn().mockResolvedValue({ ok: true, json: async () => datos });
  if (errorInicial) solicitud.mockResolvedValueOnce({ ok: false });
  vi.stubGlobal('fetch', solicitud);
  const persona = userEvent.setup();
  render(<MemoryRouter><App /></MemoryRouter>);
  await persona.click(screen.getByRole('button', { name: 'Consultar precios' }));
  return persona;
}

test('comparte la favorita entre listado y detalle y permite quitarla', async () => {
  const persona = await consultar(precios);
  await persona.click(await screen.findByRole('button', { name: /Marcar favorita · Bitcoin/ }));
  expect(screen.getByText('Favoritas: 1')).toBeDefined();
  await persona.click(screen.getByRole('link', { name: 'Ver detalle de Bitcoin' }));
  expect(screen.getByRole('heading', { name: 'Detalle de criptomoneda' })).toBeDefined();
  await persona.click(await screen.findByRole('button', { name: /Quitar favorita · Bitcoin/ }));
  expect(screen.getByText('Favoritas: 0')).toBeDefined();
  await persona.click(screen.getByRole('link', { name: 'Volver a la consulta' }));
  await persona.click(screen.getByRole('button', { name: 'Consultar precios' }));
  expect(await screen.findByRole('button', { name: /Marcar favorita · Bitcoin/ })).toBeDefined();
});

test('informa cuando no hay precios', async () => {
  await consultar();
  expect(await screen.findByText('No se encontraron resultados.')).toBeDefined();
});

test('muestra el error y permite recuperar la consulta', async () => {
  const persona = await consultar(precios, true);
  expect(await screen.findByText(/No se pudieron obtener los datos/)).toBeDefined();
  await persona.click(screen.getByRole('button', { name: 'Reintentar' }));
  expect(await screen.findByRole('heading', { name: 'Bitcoin (BTC)' })).toBeDefined();
  expect(screen.queryByRole('button', { name: 'Reintentar' })).toBeNull();
});
