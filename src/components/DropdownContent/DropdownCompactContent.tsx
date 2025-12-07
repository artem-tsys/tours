import styles from '../CountryIconsOptions.module.scss';
import type { Geo } from '../../types/geo.ts';

interface Props {
  values: Geo[];
  onSelect: (g: Geo) => void;
}

export default function DropdownCompactContent({ values, onSelect }: Props) {
  return (
    <ul className={styles.list}>
      {values.map((item) => (
        <li
          key={item.id}
          className={styles.item}
          onMouseDown={(e) => {
            e.preventDefault();
            onSelect(item);
          }}
        >
          <span className={styles.name}>{item.name}</span>
        </li>
      ))}
    </ul>
  );
}
