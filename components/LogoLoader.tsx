/**
 * Custom Logo Loader Component
 * HY TECH MEDIA HUB - Uses company logo with custom animations
 * Based on Uiverse.io by SchawnnahJ - https://uiverse.io/SchawnnahJ/tough-baboon-87
 * MIT License, Copyright (c) SchawnnahJ
 * 
 * Adapted to use HY TECH MEDIA HUB logo
 * React/TypeScript with scoped styling
 */

import React from 'react';
import styles from './LogoLoader.module.css';

interface LogoLoaderProps {
  size?: 'small' | 'medium' | 'large';
  text?: string;
  fullScreen?: boolean;
}

const LogoLoader: React.FC<LogoLoaderProps> = ({
  size = 'medium',
  text = 'Loading...',
  fullScreen = false,
}) => {
  const getSizeClass = () => {
    switch (size) {
      case 'small':
        return styles.sizeSmall;
      case 'large':
        return styles.sizeLarge;
      case 'medium':
      default:
        return styles.sizeMedium;
    }
  };

  const loaderContent = (
    <div className={`${styles.loaderContainer} ${getSizeClass()}`}>
      <div className={styles.logoWrapper}>
        <div className={styles.logo}>
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className={styles.logoSvg}>
            <circle cx="100" cy="100" r="95" fill="none" stroke="currentColor" strokeWidth="8" className={styles.outerRing} />
            <text x="100" y="110" textAnchor="middle" fontSize="72" fontWeight="900" fill="currentColor" className={styles.logoText}>
              HY
            </text>
            <circle cx="160" cy="40" r="6" fill="currentColor" className={styles.dot1} />
            <circle cx="40" cy="160" r="6" fill="currentColor" className={styles.dot2} />
          </svg>
        </div>
        <div className={styles.accentCircle1}></div>
        <div className={styles.accentCircle2}></div>
        <div className={styles.accentCircle3}></div>
      </div>
      {text && <p className={styles.loadingText}>{text}</p>}
    </div>
  );

  if (fullScreen) {
    return (
      <div className={styles.fullScreenLoader}>
        <div className={styles.fullScreenBackdrop}></div>
        {loaderContent}
      </div>
    );
  }

  return loaderContent;
};

export default LogoLoader;
