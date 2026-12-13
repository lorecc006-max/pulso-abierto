# Pulso Abierto

Aplicación web para consultar las cotizaciones de Bitcoin, Ethereum y Solana en dólares estadounidenses. Permite filtrar por nombre o símbolo, abrir el detalle de cada moneda y conservar favoritas en el navegador.

## Tecnologías

React y TypeScript con Vite, React Router para las rutas, Zustand para las favoritas y Zod para validar el formulario. El servicio consulta CoinGecko mediante Fetch. Las pruebas usan Vitest, jsdom, Testing Library y user-event.

## Instalación y ejecución

Se verificó con Node.js 24 y npm 11. Desde una terminal con Git instalado:

```bash
git clone https://github.com/lorecc006-max/pulso-abierto.git
cd pulso-abierto
npm ci
npm run dev
```

Abrir la dirección que muestra Vite. Para consultar las tres monedas, dejar el texto «todas» y la opción «Todas». Para probar el filtro, escribir «ETH». La consulta requiere conexión a Internet. Si CoinGecko limita las solicitudes, esperar antes de reintentar.

## Pruebas y producción

Desde la raíz del proyecto, ejecutar los siguientes comandos:

| Comando | Función |
| --- | --- |
| `npm run test` | Ejecuta seis pruebas de interfaz y servicio con respuestas simuladas. |
| `npm run lint` | Revisa el código con ESLint. |
| `npm run typecheck` | Comprueba los tipos de TypeScript. |
| `npm run build` | Verifica tipos y genera la versión productiva en `dist/`. |
| `npm run preview` | Sirve el último build en la dirección local indicada por Vite. |

Para comprobar la persistencia, marcar Bitcoin, abrir su detalle y recargar. La selección se conserva en el mismo navegador y origen bajo la clave `pulso-favoritas`. El desarrollo local, la vista previa y la web pública tienen almacenamientos separados.

## Mantenimiento

El listado y el detalle repetían la conversión del precio a texto. Se extrajo la función `formatearPrecio` en `src/formatearPrecio.ts`. Ambas vistas conservan el formato argentino, dos decimales y la unidad USD. Se compararon los importes con los datos de la API antes y después del cambio, se repitió el recorrido con los mismos datos y se ejecutaron las pruebas y la compilación.

## Publicación

Vercel usa Vite, el comando `npm run build` y el directorio `dist`. La regla en `vercel.json` permite abrir directamente rutas como `/criptomonedas/bitcoin`. La aplicación utiliza el servicio público de CoinGecko y no requiere variables de entorno.

## Verificación final

- Fecha de verificación local y pública: 13 de diciembre de 2026.
- Pruebas: 6 de 6 aprobadas. ESLint y TypeScript finalizaron sin errores.
- Build: generado correctamente en `dist/`.
- Preview: se comprobaron las tres cotizaciones reales, la validación, la navegación, la recarga del detalle y las favoritas sin errores bloqueantes.
- Despliegue: [Pulso Abierto en Vercel](https://pulso-abierto-rouge.vercel.app/). En Microsoft Edge se verificaron los precios de CoinGecko, el formulario, las vistas de 375 y 1280 px y la persistencia de Bitcoin como favorita tras recargar su detalle.
