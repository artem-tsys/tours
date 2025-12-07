import { useCallback, useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import type { DropdownProps } from './types';
import cn from "clsx";
import styles from './Dropdown.module.scss';

function Dropdown<T>({
	renderInput,
	renderOptions,
	wrapperClassName = '',
	onChange,
	onSelect,
	onFocus,
	value,
}: DropdownProps<T>) {
	const [open, setOpen] = useState(false);
	const wrapperRef = useRef<HTMLDivElement | null>(null);

	const handleFocus = () => {
		onFocus?.(value)
		setOpen(true);
	};

	useEffect(() => {
		function onDocClick(e: MouseEvent) {
			if (!wrapperRef.current) return;
			const contains = wrapperRef.current.contains(e.target as Node);
			if (!contains) {
				setOpen(false);
			}
		}

		document.addEventListener('mousedown', onDocClick);
		return () => document.removeEventListener('mousedown', onDocClick);
	}, []);

	const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
		onChange?.(e.target.value);
	}, [onChange]);

	const handleOptionSelect = useCallback((item: T) => {
		setOpen(false);
		if (onSelect) {
			onSelect(item);
		}
	}, [onSelect]);

	return <div
			className={cn(
				styles.container,
				wrapperClassName
			)}
			ref={wrapperRef}
		>
		<div className={styles.head}>
			{renderInput({ value, onFocus: handleFocus, onChange: handleChange })}
		</div>
		<div className={cn(
			styles.options,
			{[styles["content-open"]]: open}
		)}>
			{open && renderOptions({ onSelect: handleOptionSelect })}
		</div>
	</div>;
}

Dropdown.displayName = "Dropdown";

export default Dropdown;
