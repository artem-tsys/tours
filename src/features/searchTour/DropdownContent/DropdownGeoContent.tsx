import styles from '../../../components/DropdownContent/DropdownContent.module.scss';
import type { Geo } from '../../../types/geo';
import { getIcon } from './iconsMap.ts';

interface Props {
  values: Geo[];
  onSelect: (g: Geo) => void;
}

export default function DropdownGeoContent({ values, onSelect }: Props) {
  if (!values.length) return 'нічого не знайдено';
  
	return (
      <>
        {values.map((item) => (
          <button
            key={item.id}
            type="button"
            className={styles["dropdown-item"]}
            role="option"
            aria-label={item.name}
            onMouseDown={(e) => {
              e.preventDefault();
              onSelect(item);
            }}
            onClick={() => {
              onSelect(item);
            }}
          >
            <span className={styles["dropdown-item__icon"]}>
              { getIcon(item) }
            </span>
            <span className={styles.name}>{item.name}</span>
          </button>
        ))}
      </>
    );
 }
