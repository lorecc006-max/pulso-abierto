export function formatearPrecio(precio: number) {
  return precio.toLocaleString('es-AR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }) + ' USD';
}
