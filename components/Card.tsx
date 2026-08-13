import React from 'react';
import type { ReactNode } from 'react';
import styles from './ui.module.css';

type CardProps = {
  eyebrow?: string;
  title: string;
  description: string;
  footer?: ReactNode;
};

export function Card({ eyebrow = 'Overview', title, description, footer }: CardProps) {
  return (
    <section className={styles.card}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDescription}>{description}</p>
      {footer ? <div className={styles.cardFooter}>{footer}</div> : null}
    </section>
  );
}
