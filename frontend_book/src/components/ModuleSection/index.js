import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

export default function ModuleSection({ title, children, className }) {
  return (
    <section className={clsx(styles.section, className)}>
      <div className="container">
        <div className="row">
          <div className="col col--12">
            <h2 className={styles.sectionTitle}>{title}</h2>
          </div>
        </div>
        <div className="row">
          <div className="col col--12">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}