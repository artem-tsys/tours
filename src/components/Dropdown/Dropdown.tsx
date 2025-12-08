import { useCallback, useRef, useState } from "react";
import type { ChangeEvent, FocusEvent } from "react";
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
	const optionsRef = useRef<HTMLDivElement | null>(null);

	const handleFocus = () => {
		onFocus?.(value)
		setOpen(true);
	};

	const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
		onChange?.(e.target.value);
	}, [onChange]);

	const handleOptionSelect = useCallback((item: T) => {
		setOpen(false);
		if (onSelect) {
			onSelect(item);
		}
	}, [onSelect]);

	const handleOptionsBlur = (e: FocusEvent<HTMLDivElement>) => {
		const related = e.relatedTarget as Node | null;
		if (!optionsRef.current) return;
		// if the newly focused element is outside the options container -> close
		if (!related || !optionsRef.current.contains(related)) {
			setOpen(false);
		}
	};

	return <div
			className={cn(
				styles.container,
				wrapperClassName
			)}
			ref={wrapperRef}
		>
		<div className={styles.head}>
			{renderInput({ value, onFocus: handleFocus, onChange: handleChange})}
		</div>
		<div className={cn(
			styles.options,
			{[styles["content-open"]]: open}
		)}
			ref={optionsRef}
			onBlur={handleOptionsBlur}
		>
			{open && renderOptions({ onSelect: handleOptionSelect })}
		</div>
	</div>;
}

Dropdown.displayName = "Dropdown";

export default Dropdown;
