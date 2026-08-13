import React from 'react';
import type { ReactNode } from 'react';
import styles from './ui.module.css';

export type BadgeTone = 'neutral' | 'success' | 'warning' | 'accent';

type BadgeProps = {
  tone?: BadgeTone;
  children?: ReactNode;
};

export function Badge({ tone = 'neutral', children = 'Badge' }: BadgeProps) {
  return <span className={`${styles.badge} ${styles[tone]}`}>{children}</span>;
}
