import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

export default function ModuleCard({ title, description, link, className }) {
  return (
    <div className={clsx(styles.card, className)}>
      <div className={styles.cardContent}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <div className={styles.buttonContainer}>
          <Link to={link} className={styles.openButton}>
            Open Module →
          </Link>
        </div>
      </div>
    </div>
  );
}