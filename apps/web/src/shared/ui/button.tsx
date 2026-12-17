import { type ComponentProps } from 'react';
import styles from './button.module.css';

export function Button({ className = '', type = 'button', ...props }: ComponentProps<'button'>) {
  return <button type={type} className={`${styles.button} ${className}`} {...props} />;
}
