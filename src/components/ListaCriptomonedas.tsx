import TarjetaCriptomoneda from './TarjetaCriptomoneda';
import type { Criptomoneda } from '../types';

type Props = {
  criptomonedas: Criptomoneda[];
};

export default function ListaCriptomonedas({ criptomonedas }: Props) {
  return (
    <ul className="lista">
      {criptomonedas.map(cripto => (
        <li key={cripto.id}>
          <TarjetaCriptomoneda cripto={cripto} />
        </li>
      ))}
    </ul>
  );
}
