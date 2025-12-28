import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './Button.module.css';

export default function CTAButton({ text, link, variant = 'primary', size = 'medium', className }) {
  return (
    <Link to={link} className={clsx(styles.button, styles[variant], styles[size], className)}>
      {text}
    </Link>
  );
}