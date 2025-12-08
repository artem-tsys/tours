import cn from "clsx";
import type { JSX } from "react";
import styles from './Button.module.scss';

interface ButtonProps{
	children: React.ReactNode,
	className?: string,
	onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void,
	type?: 'button' | 'submit' | 'reset',
	disabled?: boolean,
	ariaLabel?: string,
	ariaExpanded?: boolean,
	ariaControls?: string,
	ariaPressed?: boolean,
}

export function Button ({
	children,
	className,
	type = 'button',
	onClick,
	disabled = false,
	ariaLabel,
	ariaExpanded,
	ariaControls,
	ariaPressed,
}: ButtonProps): JSX.Element {
	return <button
		type={type}
		className={cn(
			styles.button,
			className
		)}
		onClick={onClick}
		disabled={disabled}
		aria-label={ariaLabel}
		{...(ariaExpanded === undefined ? {} : { 'aria-expanded': ariaExpanded })}
		{...(ariaControls ? { 'aria-controls': ariaControls } : {})}
		{...(ariaPressed === undefined ? {} : { 'aria-pressed': ariaPressed })}
		aria-disabled={disabled}
	>
		{children}
	</button>
}
