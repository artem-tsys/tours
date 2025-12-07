import cn from "clsx";
import { forwardRef } from 'react';
import styles from './Input.module.scss';

interface InputProps {
	type?: string;
	name?: string;
	placeholder?: string;
	ariaLabel: string;
	className?: string;
	value?: string;
	onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
	onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
	onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
}

const Input = forwardRef<HTMLInputElement, InputProps>(({
	type = 'text',
	name,
	placeholder,
	ariaLabel,
	className = '',
	value,
	onFocus,
	onChange,
}, ref) => {
	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		console.log('Input change', event.target.value);
		onChange?.(event);
	};

	return (
		<input
			ref={ref}
			type={type}
			placeholder={placeholder}
			className={cn(
				styles.input,
				className
			)}
			aria-label={ariaLabel}
			onChange={handleChange}
			onFocus={onFocus}
			name={name}
			{...(value === undefined ? {} : { value })}
		/>
	);
});

Input.displayName = 'Input';

export default Input;
