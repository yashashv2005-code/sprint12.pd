'use client';

import React from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './ui.module.css';

export type ButtonState = 'primary' | 'secondary' | 'disabled';

type ButtonProps = {
  state?: ButtonState;
  label?: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ state = 'primary', label = 'Button', disabled, className = '', ...props }: ButtonProps) {
  const isDisabled = disabled || state === 'disabled';
  const classes = [styles.button, state === 'secondary' ? styles.secondary : styles.primary, isDisabled ? styles.disabled : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <button type="button" className={classes} disabled={isDisabled} {...props}>
      {label}
    </button>
  );
}
