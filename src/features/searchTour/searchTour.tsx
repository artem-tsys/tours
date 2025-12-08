import type { FormEvent } from 'react';
import { useCallback, useRef } from 'react';
import { Button } from "../../components/Button/Button.tsx";
import Dropdown from '../../components/Dropdown/Dropdown';
import Input from '../../components/Input/Input';
import GeoOptions from './DropdownContent/DropdownGeoContent';
import type { Geo } from '../../types/geo';
import useSearchStore from '../../store/searchStore.ts';
import useOfferStore from '../../store/offerStore.ts';
import { getCountyId } from "./helpers/getCountyId.ts";
import getGeoByType from "./helpers/getGeoByType.ts";
import styles from './searchTour.module.scss';

export function SearchTour({ onSubmit }: { onSubmit: (countryId: string) => Promise<void> }) {
	const search = useSearchStore((s) => s.search);
	const geo = useSearchStore((s) => s.geo);
	const selected = useSearchStore((s) => s.selected);
	const setGeo = useSearchStore((s) => s.setGeo);
	const setSearch = useSearchStore((s) => s.setSearch);
	const setSelect = useSearchStore((s) => s.setSelect);

	const isLoading = useOfferStore((s) => s.isLoading);

	const refInput = useRef<HTMLInputElement>(null);
	
	const handleFocus = useCallback(() => {
		getGeoByType(selected, search).then(setGeo)
	}, [selected, search, setGeo]);
	
	const handleChange = useCallback((value: string) => {
		void setSearch(value);
	}, [setSearch]);

	const handleSelect = useCallback((item: Geo) => {
		setSelect(item);
		if (refInput.current) refInput.current.blur();
	}, [setSelect]);

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();
		if (!selected) return;
		
		const countryId = getCountyId(selected);
		if (!countryId) return;
		
		await onSubmit(countryId)
	};
	
	return (
		<form onSubmit={handleSubmit} className={styles["search-form"]} >
			<Dropdown<Geo>
				value={search}
				onChange={handleChange}
				onSelect={handleSelect}
				onFocus={handleFocus}
				renderInput={(props) => (
					<Input
						ref={refInput}
						type="text"
						name="search"
						ariaLabel="Пошук напрямку"
						placeholder="Куди хочете поїхати?"
						value={props.value}
						onFocus={props.onFocus}
						onChange={props.onChange}
					/>
				)}
				renderOptions={(props) => <GeoOptions values={geo} onSelect={props.onSelect} />}
			/>
			<Button type={'submit'} disabled={isLoading}>Знайти</Button>
		</form>
	);
}
