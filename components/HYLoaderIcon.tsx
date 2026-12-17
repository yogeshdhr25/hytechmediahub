/**
 * HY Loader Icon Component
 * From Uiverse.io by SchawnnahJ - https://uiverse.io/SchawnnahJ/tough-baboon-87
 * MIT License, Copyright (c) SchawnnahJ
 * Adapted for Next.js with HY Tech Media Hub logo
 */

import styles from './HYLoaderIcon.module.css';

interface HYLoaderIconProps {
  size?: 'small' | 'medium' | 'large';
  showOverlay?: boolean;
}

export default function HYLoaderIcon({
  size = 'medium',
  showOverlay = false
}: HYLoaderIconProps) {
  const sizeClass = {
    small: styles['loader-small'],
    medium: styles['loader-medium'],
    large: styles['loader-large'],
  }[size];

  return (
    <div className={`${styles['loader-container']} ${showOverlay ? styles['loader-overlay'] : ''}`}>
      <div className={`${styles['loader-wrapper']} ${sizeClass}`}>
        {/* Animated orbiting elements */}
        <div className={styles['loader-animated']} />

        {/* Logo container */}
        <div className={styles['loader-logo-container']}>
          <img
            src="/assets/hy-logo.png"
            alt="HY Tech Media Hub"
            className={styles['loader-logo']}
          />
        </div>
      </div>
    </div>
  );
}
