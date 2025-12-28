import React from 'react';
import clsx from 'clsx';
import styles from './Grid.module.css';

export default function Grid({ children, maxColumns = 4, className, ...props }) {
  return (
    <div
      className={clsx(styles.grid, className)}
      style={{ '--max-columns': maxColumns }}
      {...props}
    >
      {children}
    </div>
  );
}