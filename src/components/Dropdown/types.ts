import type { ChangeEvent, FocusEvent, ReactElement } from 'react';

export interface InputRendererProps {
	value?: string;
	onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
	onFocus?: (e?: FocusEvent<HTMLInputElement>) => void;
	onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
}

export interface OptionsRendererProps<T> {
	onSelect: (item: T) => void;
}

export interface DropdownProps<T> {
	renderInput: (props: InputRendererProps) => ReactElement | null;
	renderOptions: (props: OptionsRendererProps<T>) => ReactElement | null;
	wrapperClassName?: string;
	onChange?: (value: string) => void;
	onSelect?: (value: T) => void;
	onFocus?: (value: string) => void;
	value: string;
}
