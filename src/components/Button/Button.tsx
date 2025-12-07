import cn from "clsx";
import type { JSX } from "react";
import styles from './Button.module.scss';

interface ButtonProps{
	children: React.ReactNode,
	className?: string,
	onClick?: () => void
	type?: 'button' | 'submit' | 'reset'
}

export function Button ({
	children,
	className,
	type = 'button',
	onClick
}: ButtonProps): JSX.Element {
	return <button
	type={type}
	className={cn(
		styles.button,
		className
	)}
	onClick={onClick}>
		{children}
	</button>
}
