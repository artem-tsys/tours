import type { JSX } from "react";
import { SearchTour } from "../../features/searchTour/searchTour.tsx";
import styles from './search.module.scss';

function SearchPage(): JSX.Element {
	return <div className={styles.container}>
		<SearchTour />
	</div>
}

export default SearchPage;
