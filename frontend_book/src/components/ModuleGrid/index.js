import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

export default function ModuleGrid({ children, className }) {
  return (
    <div className={clsx(styles.grid, className)}>
      {children}
    </div>
  );
}