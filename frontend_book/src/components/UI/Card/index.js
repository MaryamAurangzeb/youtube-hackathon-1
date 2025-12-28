import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './Card.module.css';

export default function Card({ title, description, link, variant = 'module', icon, className }) {
  const cardId = `card-${title.toLowerCase().replace(/\s+/g, '-')}`;
  const titleId = `${cardId}-title`;

  return (
    <div
      className={clsx(styles.card, styles[variant], className)}
      role="region"
      aria-labelledby={titleId}
    >
      <div className={styles.cardContent}>
        {icon && <div className={styles.icon} aria-hidden="true">{icon}</div>}
        <h3 id={titleId} className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        {link && (
          <Link
            to={link}
            className={styles.ctaButton}
            aria-label={`Navigate to ${title}`}
          >
            Open Module →
          </Link>
        )}
      </div>
    </div>
  );
}